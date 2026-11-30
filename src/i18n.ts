import { en, type Copy } from './content/en';
import { uk } from './content/uk';
import { ru } from './content/ru';

export const LOCALES = ['en', 'uk', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

const COPY: Record<Locale, Copy> = { en, uk, ru };

export const LOCALE_META: Record<Locale, { label: string; short: string; hreflang: string; og: string }> = {
  en: { label: 'English', short: 'EN', hreflang: 'en', og: 'en_US' },
  uk: { label: 'Українська', short: 'UK', hreflang: 'uk', og: 'uk_UA' },
  ru: { label: 'Русский', short: 'RU', hreflang: 'ru', og: 'ru_RU' },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** Локаль страницы по Astro.currentLocale; неизвестное значение → английский. */
export function getLocale(value?: string): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function getCopy(value?: string): Copy {
  return COPY[getLocale(value)];
}

/** Путь страницы: английская версия лежит в корне, остальные — под префиксом (/uk/, /ru/). */
export function localePath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/' : `/${locale}/`;
}
