<script lang="ts">
	import { useI18n } from '#lib/i18n/context.ts';
	import { beats, beatsSpecs } from '#stores/beats.svelte.ts';
	import { metronome } from '#stores/metronome.svelte.ts';
	import Minus from './svg/minus.svelte';
	import Plus from './svg/plus.svelte';

	const { t } = useI18n();
</script>

<div class="beats">
	<button
		type="button"
		aria-label={t('beats.fewer')}
		title={t('beats.fewer')}
		disabled={beats.values.length <= beatsSpecs.min}
		onclick={() => beats.decrement()}
	>
		<Minus />
	</button>

	<div class="pads" role="group" aria-label={t('beats.accents')}>
		{#each beats.values as beat, i (i)}
			<button
				type="button"
				aria-label={t('beats.beatAria', { beat: i + 1 })}
				aria-pressed={beat}
				class={{ checked: beat, highlight: metronome.playing && i === metronome.currentBeat }}
				onclick={() => beats.toggle(i)}
			></button>
		{/each}
	</div>

	<button
		type="button"
		aria-label={t('beats.more')}
		title={t('beats.more')}
		disabled={beats.values.length >= beatsSpecs.max}
		onclick={() => beats.increment()}
	>
		<Plus />
	</button>
</div>

<style>
	.beats {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--size-2);
		width: 100%;
	}

	.pads {
		display: flex;
		flex: 1 1 auto;
		justify-content: center;
		gap: var(--size-2);
		min-inline-size: 0;
	}

	.pads button {
		flex: 1 1 0;
		min-inline-size: 0;
		height: 3.5rem;
		aspect-ratio: auto;
		border: var(--border-size-2) solid var(--brand);
		background-color: transparent;
	}

	@media (max-height: 30rem) {
		.pads button {
			height: var(--size-8);
		}
	}

	@media (min-width: 50rem) and (min-height: 30rem) {
		.pads button {
			height: var(--size-9);
		}
	}

	.pads button.checked {
		background-color: var(--brand);
	}

	.pads button.highlight {
		box-shadow: inset 0 0 0 var(--size-1) var(--text-1);
	}

	.pads button.highlight.checked {
		box-shadow: inset 0 0 0 var(--size-1) var(--surface-1);
	}

	@media (hover: hover) {
		.pads button:hover {
			background-color: var(--surface-2);
		}
		.pads button.checked:hover {
			background-color: var(--brand);
			filter: brightness(1.1);
		}
	}
</style>
