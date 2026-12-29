import { browser } from '$app/env';
import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';

const native = browser && Capacitor.isNativePlatform();

interface AudioFocusResult {
	granted: boolean;
}

interface AudioFocusPlugin {
	requestFocus(): Promise<AudioFocusResult>;
	abandonFocus(): Promise<void>;
	addListener(
		eventName: 'interruption',
		listener: (event: { reason: string }) => void
	): Promise<PluginListenerHandle>;
}

const AudioFocus = registerPlugin<AudioFocusPlugin>('AudioFocus');

const nativeHaptics = native ? import('@capacitor/haptics') : null;

export function isNativePlatform(): boolean {
	return native;
}

export function canVibrate(): boolean {
	if (!browser) return false;
	if (native) return true;

	return typeof navigator.vibrate === 'function' && window.matchMedia('(pointer: coarse)').matches;
}

export function vibrateBeat(accent: boolean): void {
	if (!browser) return;

	if (nativeHaptics) {
		void nativeHaptics
			.then(({ Haptics, ImpactStyle }) =>
				Haptics.impact({ style: accent ? ImpactStyle.Heavy : ImpactStyle.Light })
			)
			.catch(() => {});
		return;
	}

	if (typeof navigator.vibrate === 'function') {
		navigator.vibrate(accent ? 35 : 18);
	}
}

export async function requestAudioFocus(): Promise<boolean> {
	if (!native) return true;

	try {
		const { granted } = await AudioFocus.requestFocus();
		return granted;
	} catch {
		return true;
	}
}

export function abandonAudioFocus(): void {
	if (!native) return;
	void AudioFocus.abandonFocus().catch(() => {});
}

export function onAudioInterruption(listener: () => void): void {
	if (!native) return;
	void AudioFocus.addListener('interruption', () => listener()).catch(() => {});
}

export function onAppBackground(listener: () => void): void {
	if (!native) return;
	void import('@capacitor/app')
		.then(({ App }) =>
			App.addListener('appStateChange', ({ isActive }) => {
				if (!isActive) listener();
			})
		)
		.catch(() => {});
}
