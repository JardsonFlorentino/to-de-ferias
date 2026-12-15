import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { pt, type TranslationDict } from './pt';
import { en } from './en';
import { es } from './es';

export type LocaleCode = 'pt' | 'en' | 'es';

const DICTIONARIES: Record<LocaleCode, TranslationDict> = {
  pt,
  en,
  es,
};

interface I18nContextValue {
  locale: LocaleCode;
  setLocale: (nextLocale: LocaleCode) => void;
  t: TranslationDict;
}

const STORAGE_KEY = 'to_de_ferias_locale';

function getInitialLocale(): LocaleCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'pt' || saved === 'en' || saved === 'es') {
      return saved;
    }
    const browserLang = navigator.language?.toLowerCase() ?? '';
    if (browserLang.startsWith('es')) return 'es';
    if (browserLang.startsWith('en')) return 'en';
  } catch {
    // Caso de SSR ou storage desabilitado
  }
  return 'pt';
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'pt',
  setLocale: () => {},
  t: pt,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>(getInitialLocale);

  const setLocale = (nextLocale: LocaleCode) => {
    setLocaleState(nextLocale);
    try {
      localStorage.setItem(STORAGE_KEY, nextLocale);
    } catch {
      // Ignora erro de storage restrito
    }
  };

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : locale;
  }, [locale]);

  const value: I18nContextValue = {
    locale,
    setLocale,
    t: DICTIONARIES[locale] ?? pt,
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useT() {
  return useContext(I18nContext);
}
