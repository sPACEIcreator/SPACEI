# SPΛCEI Message

Native Android/iOS messaging app built with Expo, React Native, and Supabase.

## Implemented in the app code
- Email/password account creation and sign-in
- Username profiles and username search
- One-to-one conversations between SPΛCEI accounts
- Cloud message storage and realtime incoming messages
- AI reply suggestions that stay as drafts until the user reviews and sends them
- Five-second star-forming SPΛCEI intro animation

## Backend setup (required before accounts and messages work)
1. Create a Supabase project.
2. Run the full SQL file at `supabase/schema.sql` in the Supabase SQL Editor.
3. In the mobile app build environment, set:
   - `EXPO_PUBLIC_SUPABASE_URL`
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY` (or the Supabase publishable key)
4. Deploy `supabase/functions/ai-suggest/index.ts` as the `ai-suggest` Edge Function.
5. Add `OPENAI_API_KEY` as a server-side Supabase secret. Never put this secret in the mobile app, GitHub, or an `EXPO_PUBLIC_` variable.

Do not put a Supabase service-role key in the mobile app. The database relies on row-level security policies in `supabase/schema.sql`.

## Install and run locally
Use Node.js 22.13 or newer for the current Expo SDK.

```bash
npm install
npx expo install --fix
npx expo start
```

Create a local `.env` file from `.env.example` and fill in the two public Supabase settings. Restart Expo after changing environment variables.

## Android build
1. Sign in to Expo with an authorized developer account.
2. From this folder, run `npx eas-cli@latest init` to link this app to an Expo EAS project. This generates the project ID in `app.json`.
3. Configure the two `EXPO_PUBLIC_` variables in the EAS environment used for the build.
4. Run `npx eas-cli@latest build --platform android --profile preview` to create an installable internal-test APK.
5. Test with separate accounts and fix issues before creating a production build.

The EAS profiles are in `eas.json`. A build has not yet been run or tested.

## Current limits — not ready for public release
- Messaging works only between SPΛCEI accounts. It does not read or send SMS, Snapchat, Instagram, WhatsApp, or other external inboxes.
- Image attachments and push notifications are not implemented.
- Blocking/reporting, moderation, account recovery/deletion/export, rate limiting, and production abuse prevention still need to be built and tested.
- Security review and tests with separate accounts are required before launch.

A parent or guardian should manage developer accounts, paid cloud services, billing, and any app-store submission.
