#!/usr/bin/env python3
"""Build audio_mix.wav: narration + CC0 BGM + the sparse SFX cue sheet."""
from __future__ import annotations
import json, math, pathlib, re, subprocess, zlib
import numpy as np
import soundfile as sf
from scipy import signal

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 24000
SFX_DIR = ROOT / "assets/audio/sfx"
EAR = SFX_DIR / "earshot"
BGM_DIR = ROOT / "assets/audio/bgm_prepared"
CUE_JSON = ROOT / "audio/sfx_cues.json"
VOICE_SRC = ROOT / "audio.wav"
VOICE = ROOT / "audio/voice_norm.wav"
OUT = ROOT / "audio_mix.wav"
RAW = ROOT / "audio/_mix_raw.wav"

# (track, start, end, section gain dB)
BGM_SECTIONS = [
    ("warm",     0.00, 200.34,  0.0),
    ("dark",   200.34, 264.60, -0.2),
    ("reveal", 264.60, 330.28, -0.2),
    ("warm",   330.28, 368.68, -0.4),
    ("dark",   368.68, 394.88, -1.2),
    ("reveal", 394.88, 478.16, -0.2),
    ("warm",   478.16, 522.08, -0.3),
    ("pulse",  522.08, 584.54, -0.6),
    ("dark",   584.54, 613.96, -1.4),
    ("warm",   613.96, 649.22, -0.3),
    ("dark",   649.22, 673.18, -1.4),
    ("warm",   673.18, 711.84, -0.3),
    ("pulse",  711.84, 774.32, -0.6),
    ("reveal", 774.32, 826.31, -0.2),
]
TRACK_GAIN = {"warm": -2.6, "dark": -2.2, "pulse": -2.2, "reveal": -2.0}
BGM_BUS_GAIN_DB = -4.0
BGM_DIPS = [
    (17.8, 20.2, -2.2),     # Berlin becomes Paris
    (40.8, 42.4, -2.2),     # CRISPR comparison
    (184.4, 186.2, -2.0),   # Paris retrieved
    (245.4, 248.0, -2.4),   # turned to match
    (271.0, 274.0, -2.2),   # Procrustes
    (358.8, 360.4, -2.6),   # 4.5%
    (397.8, 400.4, -2.0),   # third result / knows it
    (426.0, 428.6, -2.4),   # dark memories
    (463.8, 469.8, -1.8),   # Villeneuve -> Nolan
    (619.8, 622.4, -2.2),   # inflated scores
    (703.0, 706.2, -2.0),   # neuralese
    (744.0, 746.0, -2.6),   # not yet
    (821.8, 824.4, -2.0),   # Paris, last time
]
BGM_SWELLS = [
    (33.5, 2.0, 1.2),
    (394.88, 2.2, 1.2),
    (752.36, 2.2, 1.4),
    (816.08, 2.4, 1.4),
]
SOUND_FILES = {
    "marimba": EAR / "ui_marimba_pluck.wav",
    "latch": EAR / "ui_latch.wav",
    "tick": EAR / "ui_tick_soft.wav",
    "chime": EAR / "success_chime2.wav",
    "coin": EAR / "coin_soft.wav",
    "thud": EAR / "error_thud.wav",
    "boom": EAR / "boom_low.wav",
    "whoosh_soft": SFX_DIR / "trans_whoosh_soft.wav",
    "whoosh_act": SFX_DIR / "trans_whoosh_act.wav",
}
TRIM = {
    "marimba": 0.30, "latch": 0.30, "tick": 0.10, "chime": 0.95,
    "coin": 0.25, "thud": 0.14, "boom": 0.36,
}
LOWPASS = {
    "marimba": 6000, "latch": 6000, "tick": 6000, "chime": 6000,
    "coin": 6000, "thud": 1500, "boom": 1500,
    "whoosh_soft": 7000, "whoosh_act": 7000,
}


def run(cmd):
    p = subprocess.run(cmd, capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit(f"cmd failed: {' '.join(cmd)}\n{p.stderr[-2500:]}")
    return p.stderr


def measure(path):
    err = run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path),
               "-filter_complex", "ebur128=peak=true", "-f", "null", "-"])
    lufs = peak = None
    lines = err.splitlines()
    for line in lines:
        if "I:" in line:
            try: lufs = float(line.split("I:")[1].strip().split()[0])
            except Exception: pass
    for i, line in enumerate(lines):
        if "True peak:" in line:
            for j in range(i + 1, min(i + 4, len(lines))):
                if "Peak:" in lines[j]:
                    try: peak = float(lines[j].split("Peak:")[1].strip().split()[0])
                    except Exception: pass
    return lufs, peak


def normalize_voice():
    run(["ffmpeg", "-v", "error", "-y", "-i", str(VOICE_SRC),
         "-af", "loudnorm=I=-14:TP=-1:LRA=7,aresample=24000",
         "-ac", "1", "-c:a", "pcm_s16le", str(VOICE)])
    return VOICE


def load_raw(path):
    y, sr = sf.read(path, dtype="float32", always_2d=False)
    if y.ndim > 1: y = y.mean(axis=1)
    if sr != SR: y = signal.resample_poly(y, SR, sr)
    y = y - float(np.mean(y))
    y /= (np.max(np.abs(y)) + 1e-9)
    return y


def lowpass(y, cutoff):
    if not cutoff: return y
    sos = signal.butter(2, cutoff, btype="lowpass", fs=SR, output="sos")
    return signal.sosfilt(sos, y).astype(np.float32)


def prepare(sound):
    y = load_raw(SOUND_FILES[sound])
    if sound in TRIM:
        y = y[: int(TRIM[sound] * SR)].copy()
    return lowpass(y, LOWPASS.get(sound))


def pitch_shift(y, ratio):
    if abs(ratio - 1.0) < 1e-4: return y
    n = max(8, int(len(y) / ratio))
    return signal.resample(y, n).astype(np.float32)


def place(bus, y, t, target_peak, align="peak", pitch=1.0, gain_var=0.0):
    y = pitch_shift(y, pitch)
    peak = float(np.max(np.abs(y))) + 1e-9
    gain = 10 ** ((target_peak + gain_var - 20 * math.log10(peak)) / 20.0)
    y = y * gain
    if align == "peak":
        start = int(round(t * SR)) - int(np.argmax(np.abs(y)))
    elif align == "end":
        start = int(round(t * SR)) - len(y)
    else:
        start = int(round(t * SR))
    if start >= len(bus): return
    if start < 0:
        y = y[-start:]; start = 0
    end = min(start + len(y), len(bus))
    y = y[: end - start]
    a = min(int(0.004 * SR), len(y) // 2)
    b = min(int(0.008 * SR), len(y) // 2)
    if a: y[:a] *= np.linspace(0, 1, a, endpoint=False)
    if b: y[-b:] *= np.linspace(1, 0, b, endpoint=False)
    bus[start:end] += y


def loop_to_length(x, n, crossfade=1.5):
    if len(x) >= n: return x[:n].copy()
    fade = int(crossfade * SR)
    if fade <= 0 or fade >= len(x): return np.pad(x, (0, n - len(x)))
    out = np.zeros(n, dtype=np.float32)
    take = min(len(x), n)
    out[:take] = x[:take]
    pos = len(x) - fade
    while pos < n:
        take = min(len(x), n - pos)
        if take <= 0: break
        ov = min(fade, take)
        u = np.linspace(0, 1, ov, endpoint=False, dtype=np.float32)
        out[pos:pos + ov] = out[pos:pos + ov] * (1 - u) + x[:ov] * u
        if take > ov:
            out[pos + ov:pos + take] = x[ov:take]
        pos += len(x) - fade
    return out


def limit_array(y, limit=0.35):
    tmp = ROOT / "audio" / "_bgm_tmp.wav"
    out = ROOT / "audio" / "_bgm_lim.wav"
    sf.write(tmp, np.clip(y, -1, 1), SR, subtype="PCM_16")
    run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp),
         "-af", f"alimiter=limit={limit}:attack=5:release=80:level=disabled",
         "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le", str(out)])
    z, _ = sf.read(out, dtype="float32", always_2d=False)
    tmp.unlink(missing_ok=True); out.unlink(missing_ok=True)
    return z.astype(np.float32)


def bgm_bed(n):
    bed = np.zeros(n, dtype=np.float32)
    cache = {}
    fade = 1.5
    for idx, (track, start, end, gain_db) in enumerate(BGM_SECTIONS):
        if track not in cache:
            cache[track] = load_raw(BGM_DIR / f"bgm_{track}.wav")
        src = cache[track]
        prev_end = BGM_SECTIONS[idx - 1][2] if idx else 0.0
        pre = 0.0 if idx == 0 or start - prev_end > 0.1 else fade
        length = int((end - start + pre + fade) * SR)
        seg = loop_to_length(src, length, 1.5)
        seg *= 10 ** ((TRACK_GAIN[track] + gain_db) / 20.0)
        if pre:
            a = int(pre * SR)
            u = np.linspace(0, 1, a, endpoint=False, dtype=np.float32)
            seg[:a] *= np.sqrt(u)
        a = int((fade if idx < len(BGM_SECTIONS) - 1 else 3.0) * SR)
        if 0 < a < len(seg):
            u = np.linspace(1, 0, a, endpoint=False, dtype=np.float32)
            seg[-a:] *= np.sqrt(u)
        i = max(0, int(round((start - pre) * SR)))
        end_i = min(i + len(seg), n)
        bed[i:end_i] += seg[: end_i - i]
    # The voice starts at 0; let the pad arrive under it.
    a = int(0.6 * SR)
    if a < len(bed):
        bed[:a] *= np.linspace(0, 1, a, endpoint=False) ** 0.5
    b = int(3.0 * SR)
    if b < len(bed):
        bed[-b:] *= np.linspace(1, 0, b, endpoint=False) ** 0.5
    for a, b, depth in BGM_DIPS:
        i, j = int(a * SR), min(n, int(b * SR))
        if j > i:
            shape = np.ones(j - i, dtype=np.float32)
            edge = min(int(0.5 * SR), (j - i) // 2)
            if edge:
                shape[:edge] = np.linspace(0, 1, edge)
                shape[-edge:] = np.linspace(1, 0, edge)
            bed[i:j] *= 10 ** (depth * shape / 20.0)
    for t, width, gain in BGM_SWELLS:
        i = max(0, int((t - width / 2) * SR)); j = min(n, int((t + width / 2) * SR))
        if j > i:
            shape = np.hanning(j - i).astype(np.float32)
            bed[i:j] *= 10 ** (gain * shape / 20.0)
    return bed


def duck_curve(voice, depth_db=-6.0, attack_ms=150, release_ms=600):
    frame = int(0.02 * SR)
    nf = max(1, len(voice) // frame)
    rms = np.sqrt(np.mean(voice[: nf * frame].reshape(nf, frame) ** 2, axis=1))
    db = 20 * np.log10(rms + 1e-9)
    target = np.clip((db + 45.0) / 20.0, 0, 1) * depth_db
    a = 1 - math.exp(-frame / (attack_ms * 0.001 * SR))
    r = 1 - math.exp(-frame / (release_ms * 0.001 * SR))
    out = np.zeros(nf, dtype=np.float32); cur = 0.0
    for i, v in enumerate(target):
        c = a if v < cur else r
        cur += (v - cur) * c
        out[i] = cur
    return np.interp(np.arange(len(voice)) / SR, np.arange(nf) * frame / SR, out).astype(np.float32)


def main():
    normalize_voice()
    voice = load_raw(VOICE)
    n = len(voice)
    cues = json.load(open(CUE_JSON))["cues"]
    sfx = np.zeros(n, dtype=np.float32)

    for c in cues:
        sound = c["sound"]
        if sound not in SOUND_FILES:
            continue
        seed = zlib.crc32(c["id"].encode("utf-8")) & 0xFFFFFFFF
        rng = np.random.default_rng(seed)
        pitch = 1.0; gv = 0.0
        if sound in ("marimba", "latch", "tick", "chime", "coin"):
            pitch = 1.0 + rng.uniform(-0.035, 0.035)
            gv = rng.uniform(-1.0, 1.0)
        place(sfx, prepare(sound), c["time"], c["peak"], align="peak", pitch=pitch, gain_var=gv)

    # Shape the SFX bus: clear the low mud, add presence, small lift.
    sfx = signal.sosfilt(signal.butter(2, 80, btype="highpass", fs=SR, output="sos"), sfx).astype(np.float32)
    f0, gdb, q = 3000.0, 1.5, 1.0
    a = 10 ** (gdb / 40.0); w0 = 2 * np.pi * f0 / SR; alpha = np.sin(w0) / (2 * q)
    b = [1 + alpha * a, -2 * np.cos(w0), 1 - alpha * a]
    aa = [1 + alpha / a, -2 * np.cos(w0), 1 - alpha / a]
    sfx = signal.sosfilt(signal.tf2sos(b, aa), sfx).astype(np.float32) * 10 ** (1.5 / 20.0)

    bgm = limit_array(bgm_bed(n), 0.35)
    # The pads are low-mid heavy; lift presence so laptop speakers can hear
    # them under the voice without raising the sub band.
    bgm = signal.sosfilt(signal.butter(2, 95, btype="highpass", fs=SR, output="sos"), bgm).astype(np.float32)
    f0, gdb, q = 2400.0, 3.0, 0.8
    a = 10 ** (gdb / 40.0); w0 = 2 * np.pi * f0 / SR; alpha = np.sin(w0) / (2 * q)
    b = [1 + alpha * a, -2 * np.cos(w0), 1 - alpha * a]
    aa = [1 + alpha / a, -2 * np.cos(w0), 1 - alpha / a]
    bgm = signal.sosfilt(signal.tf2sos(b, aa), bgm).astype(np.float32)
    duck = duck_curve(voice, -5.0, 150, 600)
    bgm *= 10 ** ((duck + BGM_BUS_GAIN_DB) / 20.0)

    sf.write(ROOT / "audio/_sfx_stem.wav", np.clip(sfx, -1, 1), SR, subtype="PCM_16")
    sf.write(ROOT / "audio/_bgm_stem.wav", np.clip(bgm, -1, 1), SR, subtype="PCM_16")
    mix = voice + sfx + bgm
    peak = float(np.max(np.abs(mix))) + 1e-9
    if peak > 0.98: mix *= 0.98 / peak
    sf.write(RAW, np.clip(mix, -1, 1), SR, subtype="PCM_16")

    run(["ffmpeg", "-v", "error", "-y", "-i", str(RAW),
         "-af", "loudnorm=I=-14.0:TP=-1:LRA=7,alimiter=limit=0.84:attack=5:release=80:level=disabled,volume=0.6dB",
         "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le", str(OUT)])

    lufs, tp = measure(RAW)
    lufs2, tp2 = measure(OUT)
    report = {
        "output": str(OUT),
        "duration": round(n / SR, 4),
        "voice_lufs": measure(VOICE)[0],
        "raw_lufs": lufs, "raw_true_peak": tp,
        "master_chain": "loudnorm I=-14.0 TP=-1 LRA=7 + alimiter 0.84",
        "final_lufs": lufs2, "final_true_peak": tp2,
        "sfx_peak_dbfs": round(20 * math.log10(float(np.max(np.abs(sfx))) + 1e-9), 2),
        "sfx_rms_dbfs": round(20 * math.log10(math.sqrt(float(np.mean(sfx * sfx))) + 1e-9), 2),
        "bgm_peak_dbfs": round(20 * math.log10(float(np.max(np.abs(bgm))) + 1e-9), 2),
        "bgm_rms_dbfs": round(20 * math.log10(math.sqrt(float(np.mean(bgm * bgm))) + 1e-9), 2),
        "cues": len(cues),
    }
    (ROOT / "audio/mix_report.json").write_text(json.dumps(report, indent=2))
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
