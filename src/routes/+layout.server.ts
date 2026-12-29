import { building } from '$app/env';
import { resolvePathLocale } from '#lib/i18n/config.ts';
import { readSettings } from '#lib/server/settings.ts';
import { defaultSettings } from '#lib/settings.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ cookies, setHeaders, url }) => {
	const locale = resolvePathLocale(url.pathname);

	// During prerendering (the Capacitor build) there are no request cookies,
	// so render the defaults and let the client hydrate from localStorage.
	if (building) return { settings: defaultSettings, locale };

	setHeaders({
		'cache-control': 'private, no-cache'
	});

	return { settings: readSettings(cookies), locale };
};
