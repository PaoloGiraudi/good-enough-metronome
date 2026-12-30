<script>
	import { useI18n } from '#lib/i18n/context.ts';
	import { metronome } from '#stores/metronome.svelte.ts';
	import Pause from './svg/pause.svelte';
	import Play from './svg/play.svelte';

	const { t } = useI18n();
</script>

<button
	class="ghost-button"
	aria-label={t(metronome.on ? 'play.stop' : 'play.start')}
	onclick={() => (metronome.on = !metronome.on)}
>
	{#if metronome.on}
		<Pause />
	{:else}
		<Play />
	{/if}
</button>

<style>
	button {
		height: var(--size-10);
	}

	@media (max-height: 44rem) {
		button {
			height: var(--size-9);
		}
	}

	@media (max-height: 30rem) {
		button {
			height: var(--size-8);
		}
	}
</style>
