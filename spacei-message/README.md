# SPΛCEI Message — Expo starter

This is a separate React Native / Expo app folder inside the existing SPΛCEI repository. It does not replace the current website.

## Start a fresh Expo app
1. Install Node.js on a computer, or use an Expo-compatible cloud development environment.
2. Run `npx create-expo-app@latest spacei-message`.
3. Replace the generated `App.js` and `app.json` with the files in this folder.
4. Run `npx expo start` and scan the QR code with Expo Go on Android.

## Current prototype
- SPΛCEI startup animation and visual identity
- Contact list and local demo conversations
- App Finder with explicit unsupported states
- Assistant on/off preference
- No emoji characters in the app UI

## Important limitations
This is a UI prototype, not a production messaging service. Messages are kept only in app memory and disappear when the app restarts. It does not connect to SMS, WhatsApp, Instagram, Discord, or other inboxes. The assistant toggle is a preference only; no AI service is connected. No accounts, cloud sync, push notifications, image upload, subscription billing, or end-to-end encryption are implemented.

Before a public release, add a secure backend, authentication, privacy and safety controls, real supported integrations, tests, and store compliance. A parent or guardian should handle developer accounts and any payments/store agreements.
