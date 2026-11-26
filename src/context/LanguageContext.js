'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../lib/translations';
import { localizeBackendText, localizeBackendArray } from '../lib/localizeBackend';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English', native: 'English' },
  { code: 'hi', short: 'HI', label: 'हिंदी', native: 'हिंदी (Hindi)' },
  { code: 'kn', short: 'KN', label: 'ಕನ್ನಡ', native: 'ಕನ್ನಡ (Kannada)' },
  { code: 'mr', short: 'MR', label: 'मराठी', native: 'मराठी (Marathi)' }
];

const VALID_CODES = ['en', 'hi', 'kn', 'mr'];
const STORAGE_KEY = 'silkmitra_preferred_lang';

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: translations.en,
  languages: SUPPORTED_LANGUAGES,
  translateBackend: (text) => text,
  translateBackendList: (list) => list
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('en');
  const [isInitialized, setIsInitialized] = useState(false);

  // Load persisted language safely on client mount
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem(STORAGE_KEY);
      if (savedLang && VALID_CODES.includes(savedLang)) {
        setLangState(savedLang);
        if (typeof document !== 'undefined') {
          document.documentElement.lang = savedLang;
        }
      }
    } catch (e) {
      console.warn('Could not retrieve language from localStorage:', e);
    }
    setIsInitialized(true);
  }, []);

  const setLang = (newLang) => {
    const validLang = VALID_CODES.includes(newLang) ? newLang : 'en';
    setLangState(validLang);
    try {
      localStorage.setItem(STORAGE_KEY, validLang);
      if (typeof document !== 'undefined') {
        document.documentElement.lang = validLang;
      }
    } catch (e) {
      console.warn('Could not persist language to localStorage:', e);
    }
  };

  const t = translations[lang] || translations.en;

  const translateBackend = (text) => {
    return localizeBackendText(text, lang);
  };

  const translateBackendList = (list) => {
    return localizeBackendArray(list, lang);
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t,
        languages: SUPPORTED_LANGUAGES,
        translateBackend,
        translateBackendList,
        isInitialized
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    // Graceful fallback if used outside provider
    return {
      lang: 'en',
      setLang: () => {},
      t: translations.en,
      languages: SUPPORTED_LANGUAGES,
      translateBackend: (text) => text,
      translateBackendList: (list) => list,
      isInitialized: true
    };
  }
  return context;
}

export default LanguageContext;
