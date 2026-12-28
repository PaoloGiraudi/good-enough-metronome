<img alt="GEM logo" src="/static/icons/icon_512.png" style="width: 200px; height: 200px"/>

# GEM | Good Enough Metronome

GEM is a simple, yet powerful, metronome PWA built with Sveltekit, Tone.js, and styled with Open Props. GEM does one thing, and it doest it well _enough_.

## Features

- PWA
- Works offline
- Light and dark themes
- Accessible
- Adjustable tempo (30 BPM - 300 BPM), with tap tempo
- Adjustable number of beats (2 - 9)
- Customizable beat accents
- Pendulum indicator for the position between beats
- Three metronome sounds: click, wood, and beep
- Sound, silent, flash and vibrate modes
- Keyboard shortcuts (space, arrows, T)
- Remembers your settings
- Keeps the screen awake while playing

## Try it out

You can download GEM as a PWA from [Good Enough Metronome](https://goodmetronome.com).

## Android app

The Android app is a Capacitor wrapper around the same web app, with all assets bundled for offline use. It is built for F-Droid from source with no proprietary Google dependencies and no network permission.

Requirements:

- Node.js 24+ (Capacitor 9)
- JDK 21+ and Android Studio 2026.1.4+ with Android SDK platform 37

Commands:

```sh
# Build the static site and sync it into android/
pnpm build:capacitor

# Build, sync and open the project in Android Studio
pnpm android

# Build a debug APK from the command line (JAVA_HOME may need to point to JDK 21+)
pnpm build:capacitor
cd android && ./gradlew assembleDebug
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

After changing `assets/logo.svg`, regenerate the launcher icons and splash screens:

```sh
pnpm assets:android
```

The application ID is `com.goodmetronome.app`. `versionName` comes from `package.json`; set `versionCode` in `android/app/build.gradle` and add a matching changelog in `fastlane/metadata/android/en-US/changelogs/<versionCode>.txt` for each release.

F-Droid signs release APKs themselves; to build an unsigned release APK locally:

```sh
pnpm build:capacitor
cd android && ./gradlew assembleRelease
```

The unsigned APK is written to `android/app/build/outputs/apk/release/app-release-unsigned.apk`.

Native additions on Android:

- Audio focus is requested while playing, and playback stops when the app goes to the background, focus is lost, or headphones are unplugged.
- The vibrate mode uses the native vibrator through `@capacitor/haptics` (supported mobile browsers use `navigator.vibrate`).
- No network permission is requested; all assets are local.

The web app keeps using the Cloudflare adapter: `pnpm build`, `pnpm preview`, and `pnpm deploy` are unchanged. Capacitor builds use `vp build --mode capacitor`, which switches to `@sveltejs/adapter-static` and prerenders the page into `build/`.

## F-Droid

The project is MIT licensed (see `LICENSE`) and includes F-Droid fastlane metadata under `fastlane/metadata/android/en-US/`.

To submit to F-Droid:

1. Merge the release branch to the default branch and push the release tag.
2. Copy `fdroid/com.goodmetronome.app.yml` into `metadata/` in a fork of [fdroiddata](https://gitlab.com/fdroid/fdroiddata) and open a merge request (or open an RFP issue).
3. F-Droid builds the app from source on their build server. The draft metadata runs `pnpm install` and `pnpm build:capacitor` before Gradle; it may need small recipe adjustments for F-Droid's build server toolchain.
