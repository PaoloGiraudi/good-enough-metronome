import { localeMeta, resolvePathLocale } from '#lib/i18n/config.ts';
import type { Handle } from '@sveltejs/kit/hooks';

export const handle: Handle = async ({ event, resolve }) => {
	const locale = resolvePathLocale(event.url.pathname);

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%gem.lang%', localeMeta[locale].htmlLang)
	});
};
