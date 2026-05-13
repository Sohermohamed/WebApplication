import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Lang } from '../types';

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (lang: Lang) => void;
}>({
  lang: 'en',
  setLang: () => undefined,
});

const storageKey = 'tabkha-lang';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const stored = window.localStorage.getItem(storageKey);
    return stored === 'ar' ? 'ar' : 'en';
  });

  useEffect(() => {
    window.localStorage.setItem(storageKey, lang);
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang: setLangState }),
    [lang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
