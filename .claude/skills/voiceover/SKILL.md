---
name: voiceover
description: Use when a video needs a voice-over, narration, subtitles timed to speech, a user's own voice recording, or a male/female Malay AI voice. Free and offline (Kecil TTS on CPU), works in Claude Code cloud sessions from the phone. Also covers mixing VO, music and SFX separately.
---

# Voice-over (suara latar)

The user is a beginner on a phone. Reply in simple Bahasa Melayu. Never use a paid voice service without asking first.

## Engines (in this order)
1. **Kecil TTS** (default, free, offline, Malay). Voices vendored in `models/kecil/`:
   `yati` = perempuan (paling jelas), `michael` = lelaki. CPU only, about 20x real time. Licence CC BY 4.0: keep the attribution line (see Licences).
2. **User's own recording** (best for trust and brand). Ask them to record in a quiet room with a phone voice memo, pause ~1 second between lines, and upload it.
3. **Edge TTS** (optional, multilingual): `ms-MY-OsmanNeural` (lelaki), `ms-MY-YasminNeural` (perempuan). Unofficial service, no commercial licence, needs `speech.platform.bing.com` allowed and `pip install edge-tts==7.4.2`. Only for drafts or personal videos, and only if the user agrees.

## Workflow
1. Write the script as `voiceover/<name>.json` (see `voiceover/demo.json`). Short lines, one idea each. About 2.5 words per second, so 15 s ≈ 35 words.
2. Check pronunciation BEFORE generating:
   `npm run vo:check -- --script voiceover/<name>.json` (add `--audio --voice yati` to render each risky word to `public/vo/_checks/`).
   Fix brand names in `scripts/vo/pronunciation.json` (global) or per line with `"pronounce": {"Term": "respelling"}` or `"say": "..."`.
   Respelling tips (rule-based G2P): a mid-word `e` is read as schwa; split with a hyphen to get /e/ (`Ze-ki`); `Ey` gives /ej/ (`Es Ey-sya` for "S Asia"); ALL-CAPS words are spelled letter by letter.
3. Generate: `npm run vo -- --script voiceover/<name>.json --voice yati` (or `michael`). Output in `public/vo/<name>-<voice>/`: `voiceover.wav`, `lines/*.wav`, `timing.json`.
   Recording instead: `npm run vo:record -- --audio <file> --script voiceover/<name>.json`.
4. Timing is MEASURED: `timing.json` has the real start/end of every line (from the audio samples, total checked with ffprobe). Never hard-code scene lengths for narrated videos; read them from `timing.json` (see `src/vo/VoiceoverDemo.tsx`: `calculateMetadata` sets the duration, scenes start at each line, words reveal at their subtitle time).
5. Subtitles: chunks of up to 4 words. Boundaries at punctuation snap to real pauses in the audio (`source: "pause"`); others are split by phoneme weight (`source: "phoneme-weight"`, accurate to about ±150 ms). Tell the user this is not word-level forced alignment. For typography-led videos where the same words are already big on screen, suggest turning subtitles off (`showSubtitles: false`).
6. Mix: `VoiceoverDemo` props `voVolume`, `musicFile`/`musicVolume`/`duckTo` (music drops while someone speaks), `sfxFile`/`sfxVolume`. `npm run vo:sfx` makes licence-free `public/sfx/whoosh.wav` and `pad.wav`.
7. Render: `npx remotion render VoiceoverDemo videos/<name>.mp4 --props='{"timingFile":"vo/<name>-yati/timing.json", ...}'`. `remotion.config.ts` already points Remotion at the container's Chromium.
8. Listen-check: you cannot hear audio. Check `timing.json` durations, look at still frames, and ask the user to listen to the preview before the final render.

## Rules
- Talking-head or interview footage: keep the speaker's own audio. Add narration only if the user asks to replace or add it.
- Do not commit company recordings, scripts for unpublished campaigns or rendered videos to a public repo. `public/vo/` and `public/sfx/` are git-ignored. Deliver files through the project files / Drive.
- Do not invent facts in the script. Disclose synthetic voices when the platform or client requires it.
- If `npm run vo:setup` reports missing models, run `git pull`; models live in the repo so no Hugging Face access is needed. If a model must be re-downloaded, `huggingface.co` and `us.aws.cdn.hf.co` (where Hugging Face redirects model files) must be allowed in the cloud environment.
- Edge TTS (optional, `npm run vo:edge`) needs `speech.platform.bing.com` allowed and `pip install edge-tts==7.4.2`. `scripts/vo/edge_tts_run.py` makes it trust the cloud proxy certificate. Unofficial service: not for confidential scripts or guaranteed commercial use.

## Licences (keep in the video description or credits when using Kecil TTS)
"Voice: Kecil TTS by Suarify, CC BY 4.0." Package `@suarify/kecil-tts` is Apache-2.0; its Malay G2P lexicon is CC BY-SA 4.0 (Wiktionary). Model lineage: Paradee-8M (Apache-2.0), Kokoro-82M (Apache-2.0), Chatterbox (MIT). Details in `models/kecil/NOTICE.md`.
