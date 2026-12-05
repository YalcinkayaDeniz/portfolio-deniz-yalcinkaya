import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

export type Language = 'fr' | 'en';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LANG_STORAGE_KEY = 'dy_lang';

const PAGE_TITLES: Record<Language, string> = {
  fr: 'YALCINKAYA Deniz — Portfolio BUT 3 GEII · Automatisme & Électronique',
  en: 'YALCINKAYA Deniz — BUT 3 GEII Portfolio · Automation & Electronics',
};

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'fr';
  }
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'fr' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage access errors.
  }
  return 'fr';
}

function applyLanguageToDocument(lang: Language): void {
  if (typeof document === 'undefined') {
    return;
  }
  document.documentElement.lang = lang;
  document.title = PAGE_TITLES[lang];
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'fr',
  setLang: () => undefined,
  toggleLang: () => undefined,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Language>(() => {
    const initial = readInitialLanguage();
    applyLanguageToDocument(initial);
    return initial;
  });

  useEffect(() => {
    applyLanguageToDocument(lang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors.
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'fr' ? 'en' : 'fr'));
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
