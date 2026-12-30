import { useState } from 'react';
import en from './en';
import zh from './zh';
import { LanguageContext } from './useLanguage';

const translations = { en, zh };

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem('nccas-lang') || 'en';
    } catch {
      return 'en';
    }
  });

  const t = translations[language];

  const toggleLanguage = () => {
    const next = language === 'en' ? 'zh' : 'en';
    setLanguage(next);
    try {
      localStorage.setItem('nccas-lang', next);
    } catch {
      // Storage is blocked: the choice just isn't remembered
    }
  };

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
