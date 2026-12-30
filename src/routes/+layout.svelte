<script lang="ts">
	import 'open-props/style';
	import 'open-props/normalize';
	import 'open-props/colors-hsl';
	import '../app.css';
	import { browser } from '$app/env';
	import PendulumSwitch from '#components/pendulum-switch.svelte';
	import Shortcuts from '#components/shortcuts.svelte';
	import SoundSwitch from '#components/sound-switch.svelte';
	import ThemeSwitch from '#components/theme-switch.svelte';
	import Close from '#components/svg/close.svelte';
	import {
		defaultLocale,
		detectDeviceLocale,
		localeMeta,
		locales,
		pathForLocale,
		type Locale
	} from '#lib/i18n/config.ts';
	import { setI18n, type I18n } from '#lib/i18n/context.ts';
	import { translate, type MessageKey } from '#lib/i18n/translations.ts';
	import { isNativePlatform } from '#lib/native.ts';
	import { siteUrl } from '#lib/seo.ts';
	import { beats } from '#stores/beats.svelte.ts';
	import { bpm } from '#stores/bpm.svelte.ts';
	import { metronome } from '#stores/metronome.svelte.ts';
	import { mode } from '#stores/mode.svelte.ts';
	import { pendulum } from '#stores/pendulum.svelte.ts';
	import { sound } from '#stores/sound.svelte.ts';
	import type { Snippet } from 'svelte';
	import { onMount, untrack } from 'svelte';
	import type { LayoutData } from './$types';

	let { data, children }: { data: LayoutData; children: Snippet } = $props();

	let locale = $state<Locale>(untrack(() => data.locale));

	const i18n: I18n = {
		get locale() {
			return locale;
		},
		t: (key: MessageKey, vars?: Record<string, string | number>) => translate(locale, key, vars)
	};

	setI18n(i18n);

	untrack(() => {
		bpm.hydrate(data.settings.bpm, false);
		beats.hydrate(data.settings.beats, false);
		mode.hydrate(data.settings.mode, false);
		pendulum.hydrate(data.settings.pendulum, false);
		sound.hydrate(data.settings.sound, false);
	});

	onMount(() => {
		bpm.hydrate(data.settings.bpm);
		beats.hydrate(data.settings.beats);
		mode.hydrate(data.settings.mode);
		pendulum.hydrate(data.settings.pendulum);
		sound.hydrate(data.settings.sound);

		if (data.locale === defaultLocale && isNativePlatform()) {
			const detected = detectDeviceLocale();
			if (detected !== locale) locale = detected;
		}
	});

	function closeSettings() {
		const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

		document.getElementById('metronome')?.scrollIntoView({
			behavior: reducedMotion ? 'auto' : 'smooth',
			block: 'nearest',
			inline: 'start'
		});
		document.getElementById('settings-button')?.focus({ preventScroll: true });
	}

	$effect(() => {
		if (browser) {
			document.documentElement.lang = localeMeta[locale].htmlLang;
		}
	});

	const canonical = $derived(`${siteUrl}${pathForLocale(locale)}`);
	const jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'WebApplication',
			name: 'Good Enough Metronome',
			alternateName: 'GEM',
			url: canonical,
			inLanguage: localeMeta[locale].htmlLang,
			applicationCategory: 'MultimediaApplication',
			operatingSystem: 'Web',
			isAccessibleForFree: true,
			description: i18n.t('meta.description'),
			image: `${siteUrl}/icons/icon_512.png`,
			offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
		}).replaceAll('<', '\\u003c')
	);
</script>

<svelte:head>
	<title>{i18n.t('meta.title')}</title>
	<meta name="description" content={i18n.t('meta.description')} />
	<link rel="canonical" href={canonical} />
	{#each locales as alternate (alternate)}
		<link
			rel="alternate"
			hreflang={localeMeta[alternate].hreflang}
			href={`${siteUrl}${pathForLocale(alternate)}`}
		/>
	{/each}
	<link rel="alternate" hreflang="x-default" href={`${siteUrl}/`} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={i18n.t('meta.siteName')} />
	<meta property="og:locale" content={localeMeta[locale].ogLocale} />
	<meta property="og:title" content={i18n.t('meta.title')} />
	<meta property="og:description" content={i18n.t('meta.description')} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={`${siteUrl}/og-image.png`} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={i18n.t('meta.ogImageAlt')} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={i18n.t('meta.title')} />
	<meta name="twitter:description" content={i18n.t('meta.description')} />
	<meta name="twitter:image" content={`${siteUrl}/og-image.png`} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${jsonLd}\u003c/script>`}
</svelte:head>

<main>
	<div class="scroll-container">
		<section class="metronome" id="metronome" data-flash={metronome.flashLevel}>
			{@render children()}
		</section>
		<section class="sidebar" id="settings" tabindex="-1">
			<div class="sidebar-content">
				<header class="sidebar-header">
					<h2>{i18n.t('settings.title')}</h2>
					<button
						type="button"
						id="settings-close"
						aria-label={i18n.t('settings.close')}
						title={i18n.t('settings.close')}
						onclick={closeSettings}
					>
						<Close />
					</button>
				</header>
				<div class="settings">
					<ThemeSwitch />
					<SoundSwitch />
					<PendulumSwitch />
				</div>
			</div>
			<div class="sidebar-bottom">
				<Shortcuts />
				<nav class="footer-links">
					<a href="/privacy/index.html" data-sveltekit-reload>{i18n.t('links.privacy')}</a>
					<a
						href="https://github.com/PaoloGiraudi/good-enough-metronome"
						target="_blank"
						rel="noopener noreferrer">GitHub</a
					>
				</nav>
			</div>
		</section>
	</div>
</main>

<style>
	main {
		--sidebar-width: 80vw;

		direction: rtl;
		height: 100svh;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
	}

	.scroll-container {
		direction: rtl;
		display: flex;
		height: 100svh;
		width: calc(100vw + var(--sidebar-width));
	}

	.metronome {
		display: flex;
		direction: ltr;
		width: 100vw;
		background-color: var(--surface-1);
		flex-direction: column;
		padding: var(--size-4);
		padding-bottom: 0;
		scroll-snap-align: start;
		transition: background-color 70ms ease-out;
	}

	.metronome[data-flash='1'] {
		background-color: color-mix(in srgb, var(--brand) 14%, var(--surface-1));
	}

	.metronome[data-flash='2'] {
		background-color: color-mix(in srgb, var(--brand) 30%, var(--surface-1));
	}

	/* the flash must land exactly on the beat, so it turns on with no transition */
	.metronome[data-flash='1'],
	.metronome[data-flash='2'] {
		transition: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.metronome {
			transition: none;
		}
	}

	.sidebar {
		padding: var(--size-3);
		direction: ltr;
		width: var(--sidebar-width);
		scroll-snap-align: start;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.sidebar:focus {
		outline: none;
	}

	.sidebar-content {
		display: flex;
		flex-direction: column;
		gap: var(--size-4);
	}

	.sidebar-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--size-3);
	}

	.sidebar-header h2 {
		margin: 0;
		font-size: var(--font-size-3);
	}

	.sidebar-header button {
		width: var(--tap-size);
		height: var(--tap-size);
		aspect-ratio: 1;
		border: var(--border-size-1) solid var(--surface-2);
		border-radius: var(--radius-round);
	}

	@media (hover: hover) {
		.sidebar-header button:hover {
			border-color: var(--brand);
		}
	}

	.settings {
		display: flex;
		flex-direction: column;
		gap: var(--size-4);
		width: 100%;
	}

	.sidebar-bottom {
		display: flex;
		flex-direction: column;
		gap: var(--size-2);
	}

	.footer-links {
		display: flex;
		align-items: center;
		gap: var(--size-3);
		font-size: var(--font-size-0);
		line-height: 1;
	}

	.footer-links a {
		display: inline-flex;
		align-items: center;
		min-block-size: 1.5rem;
		padding: var(--size-1) 0;
		color: var(--text-1);
		opacity: 0.55;
		text-decoration: none;
	}

	@media (hover: hover) {
		.footer-links a:hover {
			opacity: 1;
			color: var(--brand);
		}
	}

	@media (max-height: 30rem) {
		.metronome {
			padding-top: var(--size-2);
		}
	}

	@media (min-width: 50rem) and (min-height: 30rem) {
		main {
			display: grid;
			place-items: center;
		}
		.scroll-container {
			display: contents;
		}

		.metronome {
			height: min(95vh, calc(var(--size-15) * 16 / 9));
			width: auto;
			aspect-ratio: 9 / 16;
			max-inline-size: 95vw;
			overflow-y: auto;
			padding: var(--size-5);
			padding-bottom: 0;
			box-shadow: var(--shadow-3);
		}

		.sidebar,
		.sidebar-content,
		.settings {
			display: contents;
		}

		.sidebar-header {
			display: none;
		}

		.sidebar-bottom {
			display: contents;
		}

		.footer-links {
			position: fixed;
			bottom: var(--size-3);
			right: var(--size-3);
			z-index: 10;
		}
	}
</style>
