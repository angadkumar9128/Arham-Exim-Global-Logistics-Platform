import React, { createContext, useContext, useEffect, useState } from "react";
import { Language } from "../types";
import { useTranslation } from "react-i18next";

interface LanguageContextType {
  selectedLang: Language;
  safeLang: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n } = useTranslation();
  const [selectedLang, setSelectedLang] = useState<Language>(i18n.language || "en");

  useEffect(() => {
    setSelectedLang(i18n.language);
  }, [i18n.language]);

  const setLanguage = (lang: Language) => {
    i18n.changeLanguage(lang);
    setSelectedLang(lang);
  };

  // Static languages handled by local TRANSLATIONS object (legacy compatibility)
  const normalizedLang = (selectedLang || "en").toLowerCase();
  const isEnglish = normalizedLang === "en" || normalizedLang.startsWith("en-");
  const isChinese = normalizedLang.startsWith("zh");
  const isStatic = isEnglish || isChinese;
  const safeLang = isStatic ? (isChinese ? "zh" : "en") : "en";

  return (
    <LanguageContext.Provider value={{ selectedLang, safeLang, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
