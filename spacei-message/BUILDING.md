# Build an Android APK

The repository includes a GitHub Actions workflow at `.github/workflows/build-android-apk.yml`.

- Open the repository's **Actions** tab.
- Select **Build SPΛCEI Message APK**.
- Choose **Run workflow** on the `main` branch.
- When the run succeeds, open it and download the `spacei-message-android-apk` artifact.

The workflow compiles the Expo app with Android Gradle tooling on GitHub-hosted runners. This repository is public, so standard GitHub-hosted runner usage for this workflow is free under GitHub's public-repository policy.

The APK can be built without EAS. Supabase connection settings still need to be configured for sign-in and messaging to work.
