# SPΛCEI Storage — Orbitz Animation

This folder is the separate home for the complete Orbitz cinematic project. It does not replace or modify the SPΛCEI Messenger project in `spacei-message/`.

## Story

A 12-day adventure following Orbitz, SPΛCEI's black pug astronaut. Orbitz travels in his purple-and-cyan UFO, lands on Verdora beneath a blue sun, explores the strange planet, searches for safe fictional food and water, makes shelter, meets a small local creature, discovers an energy crystal, restores and repairs his UFO, then returns to SPΛCEI HQ to report the discovery.

## Official character design

- Black pug, standing upright on two legs.
- Purple space helmet with a clear visor.
- Purple-and-black spacesuit.
- Purple gloves on both hands.
- Purple-and-cyan UFO.

## Project files

- `index.html` — interactive Three.js story preview with play/pause, day selection, captions, environments and a temporary animated 3D stand-in.
- `manifest.json` — generated asset/task references and project status.

## Asset pipeline

1. Official upright astronaut reference image — completed.
2. Official astronaut 3D model — completed; rig check in progress.
3. Biped rig and animation clips — next.
4. Purple-and-cyan UFO 3D model — next.
5. Export final GLB assets into this project and connect them to the preview.

The preview loads Three.js from a CDN, so the first open needs an internet connection. The Messenger APK and its source are separate and remain untouched.
