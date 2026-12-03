# Plato's Key — live explainer preview (new voiceover)

A 13:46 word-synced explainer built on the shared Video Engine canvas.

56 scenes · 826.31 s · designed on a 1920×1080 grid · rendered at **2560×1440 (2K)**.

This is the **preview deliverable**. No MP4 was rendered.

## Run it

```bash
cd "/home/jeevankumar/Videos/platos -key-2"
./start.sh
```

Opens at **http://127.0.0.1:4178/**.

There is already a preview running at **http://127.0.0.1:4179/**
(the old project is using 4178).

If port 4178 is busy:

```bash
PORT=4179 ./start.sh
```

## Controls

- `space` play / pause
- `←` / `→` seek 5 s
- `j` / `l` seek 10 s
- `s` next scene, `b` previous scene
- `f` fullscreen, `m` mute

The player is a normal HTML5 audio element; seeking is exact on localhost.

## Clean stills

```text
/preview/?capture=1&t=183.5&scale=1.333   # 2560×1440
/preview/?capture=1&t=183.5&scale=2       # 3840×2160
```

`capture=1` hides the player chrome and never loads the review panel.

## Source and timing

- `audio.wav` — supplied narration, 826.310 s, 24 kHz mono, untouched.
- `narration.txt` — exact script.
- `preview/js/data/timeline.js` — faster-whisper word timings aligned to the script (0.986 similarity).
- `preview/js/scenes/` — 56 scenes in 10 act files.
- `SCENEMAP.md` — the scene table.
- `NUMBERS.md` — every on-screen number.

## What changed from the previous cut

The new voiceover adds four visual beats:

- the expanded city-grid analogy (`two-grids`, `wrong-address`);
- the key-as-a-list-of-numbers beat (`key-numbers`);
- the conversion / arbitrary-axes beat (`grid-problem`, `two-clouds`);
- the expanded Procrustes solve (`procrustes`).

Everything else reuses the previous project's scene language and layout, re-timed to the new narration.

## Visual system

- Catppuccin Mocha; one flat `#1E1E2E` backdrop.
- Space Grotesk for the idea, Inter for supporting copy.
- No gradients, glow, shadows, grain or dither.
- Accent semantics: sky = model A, mauve = model B, yellow = key,
  green = rotation / success, red = failure / risk, peach = claim.
- Every reveal is keyed with `at()` to a spoken phrase, never a guessed percentage.
- All scenes are hard cuts except three quiet statement transitions
  (`roadmap`, `facts`, `next-word2vec`), so shared geometry never double-draws.
  The single-panel Procrustes view is a deliberate hard cut from the two-cloud layout.
- The poster frame is drawn at `t = 10.9`; pressing play starts at `0`.

## Verification

- 56/56 scenes, `gaps 0`, timeline end 826.310 s = audio duration.
- Full-timeline draw sweep at 0.5 s: **0 errors**.
- 2K background inspected at 100%: one flat `#1E1E2E` value, no texture.
- Audio play + seek at 0 / 400 / 738 s: verified.
- Playback frame time at 2K, software rendering: p50 16.7 ms, p95 33.4 ms, max 100 ms.
- Stills reviewed at every scene start + 0.4 s and every scene midpoint.
- Mobile landscape (844×390) checked; portrait shows the rotate hint.

## Sound

The preview loads `audio_mix.wav`.

- **Music:** the skill's CC0 ambient pads — `warm`, `dark`, `pulse`, and `reveal`
  (`tyballer92`, `JoaoSousa1988`, `gaby mmp`, `Drakensson`). No drums, no vocals.
  Arranged in 14 sections; the bed sits at **−38.1 LUFS RMS**, about 22.5 dB
  under the voice, and ducks a further 6 dB under speech.
- **SFX:** 175 sparse cues from the earshot palette and CC0 whoosh layers.
- Voice: loudness-normalised; BGM ducks 6 dB under speech; SFX peaks mostly −22 to −25 dBFS (bus peak −18 dBFS).
- Final mix: **−14.7 LUFS**, true peak **−0.9 dBTP**, 24 kHz mono, 826.310 s.
- `audio.wav` remains untouched.
- Spotting sheet: `audio/sfx_cues.json`; mix script: `audio/build_mix.py`.
- Pad credits: `assets/audio/CREDITS.md`.

## Credits

- Music: CC0 ambient pads from the skill reference build, credited in `assets/audio/CREDITS.md`.
- SFX: earshot palette (MIT) + CC0 whoosh layers; see `assets/audio/CREDITS.md`.

## 2K Colab render

Notebook: [`render_2k_colab.ipynb`](https://github.com/lroe/platos-key-2/blob/main/render_2k_colab.ipynb)
Repo: `https://github.com/lroe/platos-key-2`

[![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/lroe/platos-key-2/blob/main/render_2k_colab.ipynb)

1. Open the notebook in Colab.
2. Run the **Google Drive access** cell first and approve the OAuth prompt.
3. Run the remaining cells in order.
4. Output: `MyDrive/platos_key_2k/platos_key_2k.mp4` — 2560×1440, 30 fps, H.264 + AAC.
5. Chunks, `progress.json` and `render_state.json` are written to Drive as the
   render runs, so `--resume` continues after a disconnect.
6. The renderer prints `@@RENDER@@` JSON lines; the notebook turns them into a
   live frame bar with chunk, fps and ETA.

The notebook does **not** need or upload `skill.md`.
