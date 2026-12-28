import { browser } from '$app/env';
import { KeepAwake } from '@capacitor-community/keep-awake';
import { Capacitor } from '@capacitor/core';

let sentinel: WakeLockSentinel | null = null;
let wanted = false;

const native = browser && Capacitor.isNativePlatform();

function nativeKeepAwake(wake: boolean): void {
	const action = wake ? KeepAwake.keepAwake() : KeepAwake.allowSleep();
	void action.catch(() => {});
}

async function request(): Promise<void> {
	if (!browser || !wanted || sentinel || document.visibilityState !== 'visible') return;
	if (!('wakeLock' in navigator)) return;

	try {
		sentinel = await navigator.wakeLock.request('screen');
		sentinel.addEventListener('release', () => {
			sentinel = null;
			void request();
		});
	} catch {
		return;
	}
}

export function keepScreenAwake(): void {
	wanted = true;
	if (native) {
		nativeKeepAwake(true);
		return;
	}
	void request();
}

export function allowScreenSleep(): void {
	wanted = false;
	if (native) {
		nativeKeepAwake(false);
		return;
	}
	void sentinel?.release();
	sentinel = null;
}

if (browser) {
	document.addEventListener('visibilitychange', () => {
		if (document.visibilityState === 'visible') void request();
	});
}
