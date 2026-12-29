import { defineParams } from '@sveltejs/kit/params';
import { locales } from '#lib/i18n/config.ts';

export const params = defineParams({
	locale: (param) =>
		param !== 'en' && (locales as readonly string[]).includes(param) ? param : undefined
});
