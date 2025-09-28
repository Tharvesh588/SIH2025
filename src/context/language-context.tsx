'use client';

import React, { createContext, useState, useContext, ReactNode, useMemo } from 'react';
import translationsData from '@/lib/translations.json';

type Translations = typeof translationsData.en;

interface LanguageContextType {
  language: string;
  setLanguage: (language: string) => void;
  translations: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children, initialLanguage }: { children: ReactNode, initialLanguage: string }) => {
  const [language, setLanguage] = useState(initialLanguage);

  const translations = useMemo(() => {
    const langKey = language as keyof typeof translationsData;
    if (translationsData[langKey]) {
      return translationsData[langKey] as Translations;
    }
    return translationsData.en;
  }, [language]);
  
  const setLanguageAndCookie = (lang: string) => {
    setLanguage(lang);
    document.cookie = `language=${lang};path=/;max-age=31536000`;
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: setLanguageAndCookie, translations }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
