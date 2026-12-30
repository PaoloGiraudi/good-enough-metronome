<script>
	import { onMount } from 'svelte';
	import { useI18n } from '#lib/i18n/context.ts';
	import { theme } from '#stores/theme.svelte.ts';
	import Sun from './svg/sun.svelte';
	import Moon from './svg/moon.svelte';

	const { t } = useI18n();

	onMount(() => theme.sync());
</script>

<div>
	<p>{t('theme.label')}</p>
	<button
		aria-label={t('theme.aria')}
		onclick={() => theme.set(theme.value === 'light' ? 'dark' : 'light')}
	>
		<span class="icon sun"><Sun /></span>
		<span class="icon moon"><Moon /></span>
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
		background-color: transparent;
		height: var(--size-8);
	}

	.icon {
		display: flex;
	}
	:global(html[color-scheme='dark']) .moon,
	:global(html[color-scheme='light']) .sun {
		display: none;
	}

	@media (min-width: 50rem) and (min-height: 30rem) {
		button {
			position: absolute;
			top: var(--size-3);
			right: var(--size-3);
		}
		p {
			display: none;
		}
		div {
			display: contents;
		}
	}
</style>
