import { addMessages, init, locale } from 'svelte-i18n';
import { get } from 'svelte/store';
import en from '../locales/en.json';
import pl from '../locales/pl.json';
import cs from '../locales/cs.json';

export const SUPPORTED_LOCALES = ['en', 'pl', 'cs'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

const isSupported = (value: unknown): value is SupportedLocale =>
	SUPPORTED_LOCALES.includes(value as SupportedLocale);

/**
 * Registers translations and initialises svelte-i18n with English.
 * Call once at the top of every page; the participant then picks a language.
 *
 * @returns The locale that was active before initialisation (e.g. chosen on a previous page
 *          in the same tab), or null if none was set.
 */
export const setupI18n = (): SupportedLocale | null => {
	const previous = get(locale);
	addMessages('en', en);
	addMessages('pl', pl);
	addMessages('cs', cs);
	init({ fallbackLocale: 'en', initialLocale: 'en' });
	return isSupported(previous) ? previous : null;
};
