import { building } from '$app/env';
import { readSettings } from '#lib/server/settings.ts';
import { defaultSettings } from '#lib/settings.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ cookies, setHeaders }) => {
	// During prerendering (the Capacitor build) there are no request cookies,
	// so render the defaults and let the client hydrate from localStorage.
	if (building) return { settings: defaultSettings };

	setHeaders({
		'cache-control': 'private, no-cache'
	});

	return { settings: readSettings(cookies) };
};
