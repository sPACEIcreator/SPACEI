# SPΛCEI Message — Expo + Supabase starter

## What is now implemented in code
- Email/password sign-up and sign-in
- Username profiles
- User lookup by username
- One-to-one conversations
- Cloud message storage
- Realtime incoming message updates
- AI reply suggestions returned as drafts; the user must review and press Send

## 1. Create a Supabase project
Create a project in Supabase, then open **SQL Editor** and run the complete contents of `supabase/schema.sql`.

In Authentication settings, configure email confirmation and password policies. For testing, add your own test accounts. Never share your password or service-role key.

## 2. Configure the mobile app
Copy `.env.example` to `.env` and replace the two placeholders with the project URL and publishable/anon key from Supabase project settings. These are public client settings; do not put a service-role key in the app.

Install dependencies from this folder:
```bash
npx expo install expo-secure-store
npm install @supabase/supabase-js react-native-url-polyfill
npx expo start
```

Use a current Expo project generated with `npx create-expo-app`. If running through a cloud build, configure the same two EXPO_PUBLIC_ variables in that build environment. Restart Expo after changing .env.

## 3. Enable AI reply suggestions (optional)
The mobile app calls the Supabase Edge Function named `ai-suggest`. Deploy `supabase/functions/ai-suggest/index.ts` and set the server-side secret `OPENAI_API_KEY` in Supabase. Do not put the OpenAI key in App.js, GitHub, or any EXPO_PUBLIC_ variable. The function returns a suggestion only; it never sends messages automatically.

## Current limits
This is a real-backend starter, not a fully released service. It supports messages between SPΛCEI accounts only. It does not read or send SMS, Snapchat, Instagram, WhatsApp, or other external inboxes. Image attachments, push notifications, blocking/reporting, moderation, account recovery, deletion/export, encryption beyond transport/provider storage, rate limits, and production abuse prevention still need implementation and testing before public release. The app must be security-reviewed and tested with separate accounts before launch.

A parent or guardian should manage store developer accounts, billing, and any paid services.
