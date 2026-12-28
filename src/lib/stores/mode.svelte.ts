import { canVibrate } from '#lib/native.ts';
import { defaultSettings, modeLabels, modes, type Mode } from '#lib/settings.ts';
import { readSetting, writeSetting } from '#lib/storage.ts';

export { modeLabels, modes };
export type { Mode };

class ModeSetting {
	value = $state<Mode>(defaultSettings.mode);

	set = (value: Mode) => {
		this.value = value;
		writeSetting('mode', value);
	};

	cycle = () => {
		const available: readonly Mode[] = canVibrate() ? modes : modes.filter((m) => m !== 'vibrate');
		const index = available.indexOf(this.value);
		this.set(available[(index + 1) % available.length]);
	};

	hydrate = (fallback: Mode = defaultSettings.mode) => {
		const value = readSetting('mode', fallback);
		this.value = value === 'vibrate' && !canVibrate() ? defaultSettings.mode : value;
	};
}

export const mode = new ModeSetting();
