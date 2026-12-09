# Rules for this repository (Panda Mandarin Academy)

- This repository is PUBLIC. Never add children's names, progress, backups, recordings, photos or other personal data. Learners are `kid1` (reads/writes all characters) and `kid2` (picture-characters); real names are typed on the device.
- Progress sync goes to the family's PRIVATE repo `mandarin-academy-data` (files `data/academy-kid1.json`, `data/academy-kid2.json`, `data/names.json`, `data/native-review.json`, `data/diag.json`; `conflicts/` keeps any overwritten copy). Read it there before building a new module (build protocol in Project Knowledge 03).
- On every release: bump `VERSION` in `sw.js` and `APP_VERSION` in `app.js`, so installed apps fetch the new files.
- Educational content lives in `content.js` (single source). Do not change approved content without the owner's approval; log changes in Project Knowledge 03.
- Characters and story world follow Project Knowledge 08_Story_Bible.md. Before every release run `node tools/cast_check.js` (must report 0 problems).
- Recorded audio (Azure, Xiaoxiao voice): after any change to Chinese text, rebuild it: `node tools/audio_texts.js > texts.json`, then `node tools/forced_readings.mjs . texts.json forced.json` (needs pinyin-pro), then `python3 tools/make_audio.py texts.json <key file outside the repo> forced.json`. Never put the Azure key in this repository. A native speaker's pronunciation fix goes in READINGS in tools/make_audio.py. Lines without a recording fall back to the device voice and are logged in diag ("no recording: …").
