<p align="center">
	<img src="assets/hero.svg" alt="GEM - Good Enough Metronome" width="100%" />
</p>

<p align="center">
	<a href="https://f-droid.org/packages/com.goodmetronome.app/">
		<img src="assets/badge-fdroid.svg" alt="Get it on F-Droid" height="52" />
	</a>
	&nbsp;
	<a href="https://goodmetronome.com">
		<img src="assets/badge-web.svg" alt="Open the web app" height="52" />
	</a>
</p>

GEM is a simple, free and open source metronome that does one thing well enough: keep time. It works as an installable PWA on the web and as a fully offline Android app on F-Droid.

## Screenshots

<p align="center">
	<img src="fastlane/metadata/android/en-US/images/phoneScreenshots/1.png" alt="GEM light theme" width="270" />
	&nbsp;&nbsp;
	<img src="assets/screenshot-dark.png" alt="GEM dark theme" width="270" />
</p>

## Features

- **Tempo**: 30 to 300 BPM, with tap tempo and a slider
- **Beats**: 2 to 9 beats per bar with customizable accents
- **Sounds**: click, wood and beep
- **Modes**: sound, mute, flash and vibrate
- **Visuals**: pendulum indicator, light and dark themes
- **Offline**: works without a connection, remembers your settings and keeps the screen awake while playing
- **Private**: no ads, no accounts, no tracking
- **Accessible**: keyboard shortcuts on desktop (space, arrows and T) and large touch targets
- **Open source**: MIT licensed, no proprietary Android dependencies and no internet permission in the Android app

## Get GEM

- **F-Droid**: https://f-droid.org/packages/com.goodmetronome.app/
- **Web / PWA**: https://goodmetronome.com

## Development

Built with [SvelteKit](https://svelte.dev), [Tone.js](https://tonejs.github.io), [Open Props](https://open-props.style) and [Capacitor](https://capacitorjs.com).

### Web

Requires Node.js 24+ and pnpm.

```sh
pnpm install
pnpm dev      # local dev server
pnpm build    # production build for Cloudflare
pnpm preview  # preview production build
pnpm check    # svelte-check
```

### Android / F-Droid

Requires Node.js 24+, JDK 21+ and Android Studio 2026.1.4+ with Android SDK platform 37.

```sh
# Build the static site and sync it into android/
pnpm build:capacitor

# Build, sync and open the project in Android Studio
pnpm android

# Build a debug APK from the command line
pnpm build:capacitor
cd android && ./gradlew assembleDebug
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

F-Droid signs release APKs themselves. To build an unsigned release APK locally:

```sh
pnpm build:capacitor
cd android && ./gradlew assembleRelease
```

The unsigned APK is written to `android/app/build/outputs/apk/release/app-release-unsigned.apk`. The application ID is `com.goodmetronome.app`.

Native Android additions:

- Audio focus is requested while playing, and playback stops when the app goes to the background, focus is lost, or headphones are unplugged.
- Vibrate mode uses the native vibrator through `@capacitor/haptics` (supported mobile browsers use `navigator.vibrate`).
- No network permission is requested; all assets are bundled locally.

The web app keeps using the Cloudflare adapter: `pnpm build`, `pnpm preview` and `pnpm deploy` are unchanged. Capacitor builds use `vp build --mode capacitor`, which switches to `@sveltejs/adapter-static` and prerenders the page into `build/`.

After changing `assets/logo.svg`, regenerate the launcher icons and splash screens:

```sh
pnpm assets:android
```

### F-Droid metadata

The project is MIT licensed (see [LICENSE](LICENSE)) and includes F-Droid fastlane metadata under `fastlane/metadata/android/en-US/`.

To submit to F-Droid:

1. Merge the release branch to the default branch and push the release tag.
2. Copy `fdroid/com.goodmetronome.app.yml` into `metadata/` in a fork of [fdroiddata](https://gitlab.com/fdroid/fdroiddata) and open a merge request (or open an RFP issue).
3. F-Droid builds the app from source on their build server. The draft metadata runs `pnpm install` and `pnpm build:capacitor` before Gradle; it may need small recipe adjustments for F-Droid's build server toolchain.

## License

[MIT](LICENSE) - Paolo Giraudi
