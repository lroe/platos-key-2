# Audio credits

All Openverse/Freesound recordings below are **CC0**. The earshot palette was generated locally (MIT). No paid generative service was used.

## Openverse / Freesound

| Used as | Title | Creator | License | Source |
|---|---|---|---|---|
| typing bed | typing on a laptop keyboard | supersnd | CC0 | https://freesound.org/people/supersnd/sounds/215744 |
| UI pop | Bubble Pop | Mafon2 | CC0 | https://freesound.org/people/Mafon2/sounds/253956 |
| paper slides | Paper slide | Kingofgamers_cz | CC0 | https://freesound.org/people/Kingofgamers_cz/sounds/352914 |
| tension ticks | Stopwatch Ticking I.wav | Kevin.Gamble.Audio | CC0 | https://freesound.org/people/Kevin.Gamble.Audio/sounds/674233 |
| whoosh layer | Swipe Whoosh | qubodup | CC0 | https://freesound.org/people/qubodup/sounds/60007 |
| whoosh layer | Whoosh #1 | Kinoton | CC0 | https://freesound.org/people/Kinoton/sounds/427823 |
| whoosh layer | Woosh_Low_02.wav | moogy73 | CC0 | https://freesound.org/people/moogy73/sounds/425700 |
| whoosh layer | Deep Whoosh #1 | Kinoton | CC0 | https://freesound.org/people/Kinoton/sounds/351256 |
| BGM warm | Soft Synth Pad Chord Progression 95 bpm | tyballer92 | CC0 | https://freesound.org/people/tyballer92/sounds/449742 |
| BGM dark | synth pad loop (d minor) | JoaoSousa1988 | CC0 | https://freesound.org/people/JoaoSousa1988/sounds/388839 |
| BGM reveal | Unpretentious Reveal (no drums) | Drakensson | CC0 | https://freesound.org/people/Drakensson/sounds/529381 |
| BGM pulse | Minimal Ambient | gabymmp | CC0 | https://freesound.org/people/gabymmp/sounds/541865 |

License: https://creativecommons.org/publicdomain/zero/1.0/

## earshot palette

Generated locally with [earshot](https://github.com/Leonxlnx/earshot) 1.0.0 (MIT):

`ui_marimba_pluck`, `ui_click_muted`, `ui_tick_soft`, `ui_latch`, `success_chime2`, `error_thud`, `error_crackle`, `coin_soft`, `riser_soft`, `boom_low`, `cup_soft`, `scratch_soft` (placeholder; swap with a CC0 scratch if it sounds synthetic).

## Mix

- Voice: `audio/voice_norm.wav`, loudnorm to -14 LUFS, limiter.
- BGM: prepared to about -30 LUFS, bus -5.5 dB, ducked 5 dB under speech.
- SFX: earshot palette + CC0 whoosh layers; 6 kHz low-pass on UI, 1.5 kHz on thuds/booms.
- Master: loudnorm I=-14 / TP=-1 LRA=7, limiter 0.84; final **-14.9 LUFS / -1.4 dBTP**.
- Scripts: `audio/build_mix.py`, `audio/gen_cues.mjs`.
