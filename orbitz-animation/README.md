# SPΛCEI Storage — Orbitz Animation

This folder is the separate home for the Orbitz cinematic project. It does not replace or modify the SPΛCEI Messenger project in `spacei-message/`.

## Project files
- `index.html` — interactive Three.js preview of Orbitz's 12-day Verdora story. Includes play/pause, day selection, scene captions, and a temporary animated 3D stand-in.
- `manifest.json` — generated asset/task references and project status.

## Asset pipeline
1. Orbitz character reference image — completed.
2. Black pug quadruped 3D model — Meshy generation started; task status is tracked in `manifest.json`.
3. Rig check — next.
4. Quadruped rig — next.
5. Animation clips — next.
6. Export final GLB assets into this project and connect them to the preview.

The preview is usable now. It loads Three.js from a CDN, so the first open needs an internet connection.
