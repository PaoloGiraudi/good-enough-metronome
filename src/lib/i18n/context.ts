import { getContext, setContext } from 'svelte';
import type { Locale } from './config.ts';
import type { MessageKey } from './translations.ts';

export interface I18n {
	readonly locale: Locale;
	t(key: MessageKey, vars?: Record<string, string | number>): string;
}

const I18N_KEY = Symbol('i18n');

export function setI18n(i18n: I18n): void {
	setContext(I18N_KEY, i18n);
}

export function useI18n(): I18n {
	return getContext<I18n>(I18N_KEY);
}
