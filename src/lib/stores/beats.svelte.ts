import { beatsSpecs, defaultSettings, type BeatPattern } from '#lib/settings.ts';
import { readSetting, writeSetting } from '#lib/storage.ts';

export { beatsSpecs };

class Beats {
	values = $state<BeatPattern>([...defaultSettings.beats]);

	increment = (amount = 1) => {
		const added = Math.min(amount, beatsSpecs.max - this.values.length);
		if (added <= 0) return;

		this.values = [...this.values, ...Array.from({ length: added }, () => false)];
		this.#persist();
	};

	decrement = (amount = 1) => {
		const removed = Math.min(amount, this.values.length - beatsSpecs.min);
		if (removed <= 0) return;

		this.values = this.values.slice(0, this.values.length - removed);
		this.#persist();
	};

	toggle = (i: number) => {
		this.values = this.values.map((beat, index) => (index === i ? !beat : beat));
		this.#persist();
	};

	hydrate = (fallback: BeatPattern = defaultSettings.beats, fromStorage = true) => {
		const values = fromStorage ? readSetting('beats', fallback) : fallback;
		this.values = [...values];
	};

	#persist = () => writeSetting('beats', this.values);
}

export const beats = new Beats();
