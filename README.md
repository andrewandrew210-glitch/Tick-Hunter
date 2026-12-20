# Tick Hunter (Android)

Your tick-hunter.html as an offline Android app. GitHub Actions builds the APK;
the full Android project is generated during the build from `android-overrides/`.

- `www/index.html` — the app itself. Edit this to change the app.
- `.github/workflows/build-apk.yml` — build steps GitHub runs on every change.
- `android-overrides/` — mic/vibrate permissions, keep-screen-on, dark theme, signing key.
