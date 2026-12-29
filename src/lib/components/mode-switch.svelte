<script lang="ts">
	import { useI18n } from '#lib/i18n/context.ts';
	import type { MessageKey } from '#lib/i18n/translations.ts';
	import { mode, type Mode } from '#stores/mode.svelte.ts';
	import Bolt from './svg/bolt.svelte';
	import Speaker from './svg/speaker.svelte';
	import SpeakerOff from './svg/speaker-off.svelte';
	import Vibrate from './svg/vibrate.svelte';

	const icons = { sound: Speaker, mute: SpeakerOff, flash: Bolt, vibrate: Vibrate };
	const labels = {
		sound: 'mode.sound',
		mute: 'mode.mute',
		flash: 'mode.flash',
		vibrate: 'mode.vibrate'
	} satisfies Record<Mode, MessageKey>;

	const { t } = useI18n();

	let Icon = $derived(icons[mode.value]);
	let label = $derived(t(labels[mode.value]));
</script>

<button
	type="button"
	class="mode"
	aria-label={t('mode.aria', { mode: label })}
	title={label}
	onclick={mode.cycle}
>
	<Icon />
</button>

<style>
	.mode {
		position: absolute;
		inset-inline-end: 0;
		top: 50%;
		transform: translateY(-50%);
		width: var(--tap-size);
		height: var(--tap-size);
		aspect-ratio: 1;
		border: var(--border-size-1) solid var(--surface-2);
		border-radius: var(--radius-round);
	}

	@media (hover: hover) {
		.mode:hover {
			border-color: var(--brand);
		}
	}
</style>
