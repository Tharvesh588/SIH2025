'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';
import translationsData from '@/lib/translations.json';

type Translations = typeof translationsData.en;

interface LanguageContextType {
  language: string;
  setLanguage: (language: string) => void;
  translations: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState('en');

  const getTranslations = (): Translations => {
    if (language === 'hi' && translationsData.hi) {
      return translationsData.hi;
    }
    return translationsData.en;
  };

  const translations = getTranslations();

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translations }}>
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
