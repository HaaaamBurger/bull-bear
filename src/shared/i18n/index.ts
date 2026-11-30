import type { Dictionary } from './dictionary.types';
import { en } from './en';
import { useLocaleStore } from './locale.store';
import { LOCALE_TAGS, type Locale } from './locales';
import * as uk from './uk';

const DICTIONARIES: Record<Locale, Dictionary> = { uk, en };

export function currentLocale(): Locale {
  return useLocaleStore.getState().locale;
}

export function t(): Dictionary {
  return DICTIONARIES[currentLocale()];
}

export function localeTag(): string {
  return LOCALE_TAGS[currentLocale()];
}

export function useLocale(): Locale {
  return useLocaleStore((state) => state.locale);
}

export function useSetLocale(): (locale: Locale) => void {
  return useLocaleStore((state) => state.setLocale);
}

export { LOCALE_LABELS, LOCALES, type Locale } from './locales';
export type { Dictionary } from './dictionary.types';
