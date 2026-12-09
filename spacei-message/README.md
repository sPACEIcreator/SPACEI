# SPΛCEI Message

Native Android/iOS messaging app built with Expo, React Native, and Supabase.

## Implemented in the app code
- Email/password account creation and sign-in
- Username profiles and username search
- One-to-one conversations between SPΛCEI accounts
- Cloud message storage and realtime incoming messages
- AI reply suggestions that stay as drafts until the user reviews and sends them
- Five-second star-forming SPΛCEI intro animation

## Backend status
The Supabase project is already provisioned and active. The initial schema and RLS-helper hardening migrations have been applied. The four public tables are protected by row-level security, and the RLS helper functions live in a non-exposed `private` schema. The `ai-suggest` Edge Function is deployed with JWT verification enabled.

The AI function still needs an `OPENAI_API_KEY` configured as a Supabase Edge Function secret before suggestions will work. This API may incur usage charges, so a parent or guardian should manage the key and billing. Never put this key in the mobile app, GitHub, or an `EXPO_PUBLIC_` variable.

## Mobile configuration
Set these two public app configuration values in the Expo `preview` environment:
- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY` (the Supabase publishable key is suitable)

These values are required for sign-in and messaging. The publishable key is designed for client apps; never put a Supabase service-role or secret key in the mobile app.

For local development, copy `.env.example` to `.env`, fill in the same two values, then run:

```bash
npm install
npx expo install --fix
npx expo start
```

## Android APK build
The `preview` profile in `eas.json` is configured for an internal Android APK. The app still needs to be linked to an Expo EAS project (which adds `extra.eas.projectId` to `app.json`), and the two public Supabase environment variables must be configured in EAS before a cloud build can run.

A parent or guardian should manage the Expo developer account, any paid cloud build usage, billing, and any app-store submission. No APK has been built or tested yet.

## Current limits — not ready for public release
- Messaging works only between SPΛCEI accounts. It does not read or send SMS, Snapchat, Instagram, WhatsApp, or other external inboxes.
- Image attachments and push notifications are not implemented.
- Blocking/reporting, moderation, account recovery/deletion/export, rate limiting, and production abuse prevention still need to be built and tested.
- Security review and tests with separate accounts are required before launch.
