import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import translations from '../locales/index';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('VI');

  // Try to load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('vgs-lang');
    if (saved && (saved === 'VI' || saved === 'EN')) {
      setLang(saved);
    }
  }, []);

  const changeLanguage = useCallback((newLang) => {
    setLang(newLang);
    localStorage.setItem('vgs-lang', newLang);
  }, []);

  const t = useCallback((key) => {
    const keys = key.split('.');
    let current = translations[lang];
    if (!current) return key;
    for (const k of keys) {
      if (current[k] === undefined) {
        console.warn(`Translation key not found: ${key}`);
        return key;
      }
      current = current[k];
    }
    return current;
  }, [lang]);

  const value = useMemo(() => ({
    lang,
    changeLanguage,
    t
  }), [lang, changeLanguage, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

