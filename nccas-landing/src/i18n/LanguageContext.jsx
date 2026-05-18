import { createContext, useContext, useState } from 'react';
import en from './en';
import zh from './zh';

const translations = { en, zh };

const LanguageContext = createContext();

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
    } catch {}
  };

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
