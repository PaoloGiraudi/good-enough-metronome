<script lang="ts">
	import { useI18n } from '#lib/i18n/context.ts';
	import type { MessageKey } from '#lib/i18n/translations.ts';
	import { sound, type SoundType } from '#stores/sound.svelte.ts';
	import Beep from './svg/sound-beep.svelte';
	import Click from './svg/sound-click.svelte';
	import Wood from './svg/sound-wood.svelte';

	const icons = { click: Click, wood: Wood, beep: Beep };
	const labels = {
		click: 'sound.click',
		wood: 'sound.wood',
		beep: 'sound.beep'
	} satisfies Record<SoundType, MessageKey>;

	const { t } = useI18n();

	let Icon = $derived(icons[sound.value]);
	let label = $derived(t(labels[sound.value]));
</script>

<div>
	<p>{t('sound.label')}</p>
	<button
		type="button"
		aria-label={t('sound.aria', { sound: label })}
		title={t('sound.title', { sound: label })}
		onclick={sound.cycle}
	>
		<span class="icon"><Icon /></span>
		<span class="label">{label}</span>
	</button>
</div>

<style>
	div {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--size-1);
		aspect-ratio: auto;
		height: var(--size-8);
		padding: 0 var(--size-2);
		background-color: transparent;
		font-size: var(--font-size-0);
	}

	.icon {
		display: flex;
	}

	@media (min-width: 50rem) and (min-height: 30rem) {
		button {
			position: absolute;
			top: var(--size-3);
			right: calc(var(--size-3) + var(--tap-size) + var(--size-2));
			width: var(--tap-size);
			padding: 0;
		}
		p,
		.label {
			display: none;
		}
		div {
			display: contents;
		}
	}
</style>
