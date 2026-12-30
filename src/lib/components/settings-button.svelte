<script lang="ts">
	import { useI18n } from '#lib/i18n/context.ts';
	import Sliders from './svg/sliders.svelte';

	const { t } = useI18n();

	function openSettings() {
		const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

		document.getElementById('settings')?.scrollIntoView({
			behavior: reducedMotion ? 'auto' : 'smooth',
			block: 'nearest',
			inline: 'start'
		});
		document.getElementById('settings-close')?.focus({ preventScroll: true });
	}
</script>

<button
	type="button"
	class="settings-button"
	id="settings-button"
	aria-label={t('settings.title')}
	title={t('settings.title')}
	onclick={openSettings}
>
	<Sliders />
</button>

<style>
	.settings-button {
		position: absolute;
		inset-inline-start: 0;
		top: 50%;
		transform: translateY(-50%);
		width: var(--tap-size);
		height: var(--tap-size);
		aspect-ratio: 1;
		border: var(--border-size-1) solid var(--surface-2);
		border-radius: var(--radius-round);
	}

	@media (hover: hover) {
		.settings-button:hover {
			border-color: var(--brand);
		}
	}

	@media (min-width: 50rem) and (min-height: 30rem) {
		.settings-button {
			display: none;
		}
	}
</style>
