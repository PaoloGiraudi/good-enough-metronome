import { locales } from '#lib/i18n/config.ts';

export const entries = __CAPACITOR__
	? () => locales.filter((locale) => locale !== 'en').map((locale) => ({ lang: locale }))
	: undefined;
