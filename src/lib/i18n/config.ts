export const locales = [
	'en',
	'it',
	'es',
	'fr',
	'de',
	'pt',
	'zh',
	'ja',
	'ko',
	'ru',
	'hi',
	'id',
	'tr',
	'nl',
	'pl',
	'vi'
] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeMeta: Record<
	Locale,
	{ htmlLang: string; ogLocale: string; hreflang: string; label: string }
> = {
	en: { htmlLang: 'en', ogLocale: 'en_US', hreflang: 'en', label: 'English' },
	it: { htmlLang: 'it', ogLocale: 'it_IT', hreflang: 'it', label: 'Italiano' },
	es: { htmlLang: 'es', ogLocale: 'es_ES', hreflang: 'es', label: 'Español' },
	fr: { htmlLang: 'fr', ogLocale: 'fr_FR', hreflang: 'fr', label: 'Français' },
	de: { htmlLang: 'de', ogLocale: 'de_DE', hreflang: 'de', label: 'Deutsch' },
	pt: { htmlLang: 'pt-BR', ogLocale: 'pt_BR', hreflang: 'pt-BR', label: 'Português' },
	zh: { htmlLang: 'zh-CN', ogLocale: 'zh_CN', hreflang: 'zh-Hans', label: '中文' },
	ja: { htmlLang: 'ja', ogLocale: 'ja_JP', hreflang: 'ja', label: '日本語' },
	ko: { htmlLang: 'ko', ogLocale: 'ko_KR', hreflang: 'ko', label: '한국어' },
	ru: { htmlLang: 'ru', ogLocale: 'ru_RU', hreflang: 'ru', label: 'Русский' },
	hi: { htmlLang: 'hi', ogLocale: 'hi_IN', hreflang: 'hi', label: 'हिन्दी' },
	id: { htmlLang: 'id', ogLocale: 'id_ID', hreflang: 'id', label: 'Bahasa Indonesia' },
	tr: { htmlLang: 'tr', ogLocale: 'tr_TR', hreflang: 'tr', label: 'Türkçe' },
	nl: { htmlLang: 'nl', ogLocale: 'nl_NL', hreflang: 'nl', label: 'Nederlands' },
	pl: { htmlLang: 'pl', ogLocale: 'pl_PL', hreflang: 'pl', label: 'Polski' },
	vi: { htmlLang: 'vi', ogLocale: 'vi_VN', hreflang: 'vi', label: 'Tiếng Việt' }
};

export function isLocale(value: unknown): value is Locale {
	return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

export function resolvePathLocale(pathname: string): Locale {
	const segment = pathname.split('/')[1];
	return isLocale(segment) && segment !== defaultLocale ? segment : defaultLocale;
}

export function pathForLocale(locale: Locale): string {
	return locale === defaultLocale ? '/' : `/${locale}`;
}

export function detectDeviceLocale(): Locale {
	if (typeof navigator === 'undefined') return defaultLocale;

	const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
	for (const language of languages) {
		const code = language.toLowerCase().split('-')[0];
		if (isLocale(code) && code !== defaultLocale) return code;
	}

	return defaultLocale;
}
