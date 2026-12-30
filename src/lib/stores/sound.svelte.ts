import { defaultSettings, soundTypes, type SoundType } from '#lib/settings.ts';
import { readSetting, writeSetting } from '#lib/storage.ts';

export { soundTypes };
export type { SoundType };

class SoundSetting {
	value = $state<SoundType>(defaultSettings.sound);

	set = (value: SoundType) => {
		this.value = value;
		writeSetting('sound', value);
	};

	cycle = () => {
		const index = soundTypes.indexOf(this.value);
		this.set(soundTypes[(index + 1) % soundTypes.length]);
	};

	hydrate = (fallback: SoundType = defaultSettings.sound, fromStorage = true) => {
		this.value = fromStorage ? readSetting('sound', fallback) : fallback;
	};
}

export const sound = new SoundSetting();
