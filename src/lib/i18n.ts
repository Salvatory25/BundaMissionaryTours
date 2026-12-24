import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enCommon from '@/locales/en/common.json';
import frCommon from '@/locales/fr/common.json';
import deCommon from '@/locales/de/common.json';

export const SUPPORTED_LANGUAGES = ['en', 'fr', 'de'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: SupportedLanguage = 'en';

export const LANGUAGE_LABELS: Record<SupportedLanguage, { name: string; native: string }> = {
  en: { name: 'English', native: 'English' },
  fr: { name: 'French', native: 'Français' },
  de: { name: 'German', native: 'Deutsch' },
};

export function isSupportedLanguage(lang: string | undefined): lang is SupportedLanguage {
  return Boolean(lang && SUPPORTED_LANGUAGES.includes(lang as SupportedLanguage));
}

export function buildLocalizedPath(lang: SupportedLanguage, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/') return `/${lang}`;
  return `/${lang}${clean}`;
}

export function switchLanguageInPath(pathname: string, targetLang: SupportedLanguage): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && isSupportedLanguage(segments[0])) {
    segments[0] = targetLang;
    return `/${segments.join('/')}`;
  }
  return `/${targetLang}${pathname === '/' ? '' : pathname}`;
}

i18n.use(initReactI18next).init({
  resources: {
    en: { common: enCommon },
    fr: { common: frCommon },
    de: { common: deCommon },
  },
  lng: DEFAULT_LANGUAGE,
  fallbackLng: DEFAULT_LANGUAGE,
  defaultNS: 'common',
  ns: ['common'],
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
