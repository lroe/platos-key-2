#!/usr/bin/env node
/**
 * Render the Plato's Key live canvas at 2K and mux the preview mix.
 *
 * The renderer captures the canvas as JPEG frames, pipes them straight into
 * ffmpeg (no PNG frame dump), writes 20-second chunks, and copies each chunk to
 * Google Drive as soon as it finishes. A disconnect loses at most one chunk.
 *
 * Usage:
 *   node render/render-2k.mjs \
 *     --url http://127.0.0.1:4173/preview/ \
 *     --audio audio_mix.wav \
 *     --work-dir /content/platos_key_render \
 *     --drive-dir /content/drive/MyDrive/platos_key_2k \
 *     --chrome-path /root/.cache/ms-playwright/chromium-.../chrome \
 *     --fps 30 --width 2560 --height 1440 --chunk-frames 600 --duration 826.31 --resume
 */

import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) {
      out[key] = true;
    } else {
      out[key] = next;
      i += 1;
    }
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));
const FPS = Number(args.fps || 30);
const WIDTH = Number(args.width || 2560);
const HEIGHT = Number(args.height || 1440);
const DURATION = Number(args.duration || 826.31);
const START = Number(args.start || 0);
const START_FRAME = Math.round(START * FPS);
const OUTPUT_NAME = String(args['output-name'] || 'platos_key_2k.mp4');
const CHUNK_FRAMES = Number(args['chunk-frames'] || 600);
const TOTAL_FRAMES = Math.ceil(DURATION * FPS);
const CHUNK_COUNT = Math.ceil(TOTAL_FRAMES / CHUNK_FRAMES);
const WORK = path.resolve(args['work-dir'] || 'render/work');
const DRIVE = args['drive-dir'] ? path.resolve(args['drive-dir']) : null;
const AUDIO = path.resolve(args.audio || 'audio.wav');
const RESUME = Boolean(args.resume);
const FORCE = Boolean(args.force);
const PROGRESS_EVERY = Number(args['progress-every'] || 10);
const DRIVE_PROGRESS_EVERY_MS = Number(args['drive-progress-ms'] || 5000);

const chunksDir = path.join(WORK, 'chunks');
const driveChunksDir = DRIVE ? path.join(DRIVE, 'chunks') : null;
const concatPath = path.join(WORK, 'concat.txt');
const silentVideo = path.join(WORK, 'video_noaudio.mp4');
const finalLocal = path.join(WORK, OUTPUT_NAME);
const finalDrive = DRIVE ? path.join(DRIVE, OUTPUT_NAME) : null;
const statePath = path.join(WORK, 'render_state.json');
const progressPath = path.join(WORK, 'progress.json');
const driveStatePath = DRIVE ? path.join(DRIVE, 'render_state.json') : null;
const driveProgressPath = DRIVE ? path.join(DRIVE, 'progress.json') : null;

let startedAt = Date.now();
let renderStartedAt = Date.now();
let lastDriveProgress = 0;
let currentChunk = 0;
let currentFrame = 0;
let browser = null;

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

function writeJson(file, value) {
  if (!file) return;
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}

function humanDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '—';
  const s = Math.round(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return h > 0 ? `${h}h ${m}m ${r}s` : `${m}m ${r}s`;
}

function emit(payload, { drive = false } = {}) {
  const body = {
    updated_at: new Date().toISOString(),
    ...payload,
  };
  console.log(`@@RENDER@@ ${JSON.stringify(body)}`);
  const now = Date.now();
  if (drive || now - lastDriveProgress > DRIVE_PROGRESS_EVERY_MS) {
    lastDriveProgress = now;
    writeJson(driveProgressPath, body);
  }
}

function emitError(error) {
  emit({
    status: 'error',
    message: error?.stack || String(error),
    chunk: currentChunk,
    chunks: CHUNK_COUNT,
    frame: currentFrame,
    total_frames: TOTAL_FRAMES,
  }, { drive: true });
}

function runFfmpeg(argv, { captureStderr = true, stdin = 'ignore' } = {}) {
  const ff = spawn('ffmpeg', argv, {
    stdio: [stdin, 'ignore', captureStderr ? 'pipe' : 'inherit'],
  });
  let stderr = '';
  if (captureStderr) {
    ff.stderr.on('data', (data) => { stderr += data.toString(); });
  }
  return { ff, stderr: () => stderr };
}

async function renderChunk(i, page) {
  const startFrame = i * CHUNK_FRAMES;
  const endFrame = Math.min(TOTAL_FRAMES, startFrame + CHUNK_FRAMES);
  const startLocal = startFrame;
  const name = `chunk_${String(i).padStart(4, '0')}.mp4`;
  const localPath = path.join(chunksDir, name);
  const drivePath = driveChunksDir ? path.join(driveChunksDir, name) : null;

  if (!FORCE && drivePath && fs.existsSync(drivePath) && fs.statSync(drivePath).size > 10_000) {
    if (!fs.existsSync(localPath) || fs.statSync(localPath).size < 10_000) {
      fs.copyFileSync(drivePath, localPath);
    }
    emit({
      status: 'rendering',
      message: `resume: ${name} already on Drive`,
      chunk: i + 1,
      chunks: CHUNK_COUNT,
      frame: endFrame,
      total_frames: TOTAL_FRAMES,
      percent: Number(((endFrame / TOTAL_FRAMES) * 100).toFixed(2)),
    });
    return;
  }
  if (!FORCE && fs.existsSync(localPath) && fs.statSync(localPath).size > 10_000) {
    if (drivePath) {
      ensureDir(path.dirname(drivePath));
      fs.copyFileSync(localPath, drivePath);
    }
    emit({
      status: 'rendering',
      message: `resume: ${name} already rendered`,
      chunk: i + 1,
      chunks: CHUNK_COUNT,
      frame: endFrame,
      total_frames: TOTAL_FRAMES,
      percent: Number(((endFrame / TOTAL_FRAMES) * 100).toFixed(2)),
    });
    return;
  }

  if (fs.existsSync(localPath)) fs.unlinkSync(localPath);
  currentChunk = i + 1;
  startedAt = Date.now();

  const ffArgs = [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', String(FPS), '-i', '-',
    '-an',
    '-c:v', 'libx264', '-preset', 'ultrafast', '-tune', 'animation',
    '-crf', '18', '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    localPath,
  ];
  const { ff, stderr } = runFfmpeg(ffArgs, { stdin: 'pipe' });

  try {
    for (let frame = startFrame; frame < endFrame; frame += 1) {
      currentFrame = frame;
      const t = (START_FRAME + frame) / FPS;
      const dataUrl = await page.evaluate((time) => {
        window.__drawAt(time);
        const canvas = document.querySelector('#stage');
        return canvas.toDataURL('image/jpeg', 0.95);
      }, t);
      const comma = dataUrl.indexOf(',');
      if (comma < 0) throw new Error(`bad frame data at ${t}`);
      const buffer = Buffer.from(dataUrl.slice(comma + 1), 'base64');
      if (!ff.stdin.write(buffer)) {
        await once(ff.stdin, 'drain');
      }

      const doneFrames = frame - startFrame + 1;
      if (doneFrames % PROGRESS_EVERY === 0 || frame === endFrame - 1) {
        const elapsed = (Date.now() - startedAt) / 1000;
        const chunkFps = doneFrames / Math.max(elapsed, 0.001);
        const elapsedTotal = (Date.now() - renderStartedAt) / 1000;
        const overallFps = (frame + 1) / Math.max(elapsedTotal, 0.001);
        const remaining = TOTAL_FRAMES - frame - 1;
        emit({
          status: 'rendering',
          chunk: i + 1,
          chunks: CHUNK_COUNT,
          frame: frame + 1,
          total_frames: TOTAL_FRAMES,
          percent: Number((((frame + 1) / TOTAL_FRAMES) * 100).toFixed(2)),
          fps: Number(overallFps.toFixed(2)),
          chunk_fps: Number(chunkFps.toFixed(2)),
          eta_seconds: Math.round(remaining / Math.max(overallFps, 0.001)),
          eta: humanDuration(remaining / Math.max(overallFps, 0.001)),
          chunk_progress: Number(((doneFrames / (endFrame - startFrame)) * 100).toFixed(1)),
          chunk_frames: endFrame - startFrame,
          start: START,
        });
      }
    }
    ff.stdin.end();
    const code = await once(ff, 'close').then(([value]) => value);
    if (code !== 0) {
      throw new Error(`ffmpeg exited ${code}: ${stderr().slice(-2000)}`);
    }
    if (!fs.existsSync(localPath) || fs.statSync(localPath).size < 10_000) {
      throw new Error(`chunk ${name} was not written`);
    }
    if (drivePath) {
      ensureDir(path.dirname(drivePath));
      fs.copyFileSync(localPath, drivePath);
    }
    emit({
      status: 'rendering',
      message: `saved ${name}`,
      chunk: i + 1,
      chunks: CHUNK_COUNT,
      frame: endFrame,
      total_frames: TOTAL_FRAMES,
      percent: Number(((endFrame / TOTAL_FRAMES) * 100).toFixed(2)),
    }, { drive: true });
  } catch (error) {
    try { ff.kill('SIGKILL'); } catch {}
    if (fs.existsSync(localPath)) fs.unlinkSync(localPath);
    throw error;
  }
}

async function concatAndMux() {
  const chunkPaths = [];
  for (let i = 0; i < CHUNK_COUNT; i += 1) {
    const p = path.join(chunksDir, `chunk_${String(i).padStart(4, '0')}.mp4`);
    if (!fs.existsSync(p)) throw new Error(`missing chunk ${p}`);
    chunkPaths.push(p);
  }
  const text = chunkPaths.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join('\n');
  fs.writeFileSync(concatPath, `${text}\n`);

  emit({ status: 'encoding', message: 'concatenating chunks', frame: TOTAL_FRAMES, total_frames: TOTAL_FRAMES }, { drive: true });
  const concat = runFfmpeg([
    '-hide_banner', '-loglevel', 'error', '-y',
    '-f', 'concat', '-safe', '0', '-i', concatPath,
    '-c', 'copy', '-movflags', '+faststart', silentVideo,
  ]);
  const concatCode = await new Promise((resolve) => concat.ff.on('close', resolve));
  if (concatCode !== 0) throw new Error(`concat failed: ${concat.stderr().slice(-2000)}`);

  emit({ status: 'encoding', message: 'muxing narration', frame: TOTAL_FRAMES, total_frames: TOTAL_FRAMES }, { drive: true });
  const mux = runFfmpeg([
    '-hide_banner', '-loglevel', 'error', '-y',
    '-i', silentVideo, '-ss', String(START), '-t', String(DURATION), '-i', AUDIO,
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
    '-shortest', '-movflags', '+faststart', finalLocal,
  ]);
  const muxCode = await new Promise((resolve) => mux.ff.on('close', resolve));
  if (muxCode !== 0) throw new Error(`mux failed: ${mux.stderr().slice(-2000)}`);

  if (finalDrive) {
    ensureDir(path.dirname(finalDrive));
    fs.copyFileSync(finalLocal, finalDrive);
  }
  const size = fs.statSync(finalLocal).size;
  emit({
    status: 'done',
    message: 'render complete',
    frame: TOTAL_FRAMES,
    total_frames: TOTAL_FRAMES,
    percent: 100,
    output: finalDrive || finalLocal,
    output_bytes: size,
    output_gb: Number((size / 1024 ** 3).toFixed(2)),
  }, { drive: true });
}

async function main() {
  ensureDir(WORK);
  ensureDir(chunksDir);
  if (DRIVE) ensureDir(DRIVE);
  if (DRIVE && driveChunksDir) ensureDir(driveChunksDir);
  if (!fs.existsSync(AUDIO)) throw new Error(`audio not found: ${AUDIO}`);

  const prior = readJson(statePath) || (driveStatePath ? readJson(driveStatePath) : null);
  if (prior && !FORCE) {
    if (Number(prior.fps) !== FPS || Number(prior.width) !== WIDTH || Number(prior.height) !== HEIGHT || Number(prior.total_frames) !== TOTAL_FRAMES || Number(prior.start || 0) !== START) {
      throw new Error(`render state mismatch: ${JSON.stringify(prior)}. Pass --force to start over.`);
    }
  }
  const state = {
    fps: FPS,
    width: WIDTH,
    height: HEIGHT,
    duration: DURATION,
    total_frames: TOTAL_FRAMES,
    start: START,
    chunk_frames: CHUNK_FRAMES,
    chunks: CHUNK_COUNT,
    audio: AUDIO,
    created_at: new Date().toISOString(),
  };
  writeJson(statePath, state);
  if (driveStatePath) writeJson(driveStatePath, state);

  emit({
    status: 'starting',
    message: 'launching Chromium',
    frame: 0,
    total_frames: TOTAL_FRAMES,
    start: START,
    chunks: CHUNK_COUNT,
    fps_target: FPS,
    width: WIDTH,
    height: HEIGHT,
  }, { drive: true });

  const launchOptions = {
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
  };
  if (args['chrome-path']) launchOptions.executablePath = String(args['chrome-path']);
  browser = await chromium.launch(launchOptions);
  const page = await browser.newPage({
    viewport: { width: WIDTH, height: HEIGHT },
    deviceScaleFactor: 1,
  });
  const url = new URL(args.url || 'http://127.0.0.1:4173/preview/');
  url.searchParams.set('capture', '1');
  url.searchParams.set('t', '0');
  url.searchParams.set('scale', String(WIDTH / 1920));
  await page.goto(url.toString(), { waitUntil: 'load', timeout: 120_000 });
  await page.waitForFunction(() => window.__state && window.__state().ready, null, { timeout: 120_000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  const dims = await page.evaluate(() => {
    const c = document.querySelector('#stage');
    return { width: c.width, height: c.height };
  });
  if (dims.width !== WIDTH || dims.height !== HEIGHT) {
    throw new Error(`canvas is ${dims.width}x${dims.height}, expected ${WIDTH}x${HEIGHT}`);
  }

  renderStartedAt = Date.now();
  for (let i = 0; i < CHUNK_COUNT; i += 1) {
    await renderChunk(i, page);
  }

  await browser.close();
  browser = null;
  await concatAndMux();
}

main().catch(async (error) => {
  emitError(error);
  console.error(error?.stack || error);
  try { if (browser) await browser.close(); } catch {}
  process.exitCode = 1;
});
