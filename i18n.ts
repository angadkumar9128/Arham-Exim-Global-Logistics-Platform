import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { translateText } from "./services/translationService";

// Static translations extracted from constants.tsx
const resources = {
  en: {
    translation: {
      "brandName": "Arham Exim",
      "tagline": "Precision. Compliance. Global Scale.",
      "welcomeTitle": "Welcome to Arham Exim",
      "heroTitle": "Connecting the World Through Expert Logistics Solutions",
      "heroSubtitle": "Arham Exim is a leading logistics and supply chain solutions provider, specializing in efficient and cost-effective transportation, warehousing, and distribution services. We provide enterprise-grade logistics solutions connecting India, China, and the world through AI-driven precision and door-to-door reliability.",
      "getStarted": "Request a Quote",
      "talkToAi": "Talk to AI Assistant",
      "services": "Our Services",
      "about": "About Us",
      "contactUs": "Contact Us",
      "gallery": "Gallery",
      "helpCenter": "Help Center",
      "admin": "Admin Portal",
      "chatPrompt": "Hi 👋 I can help you with logistics services, quotes, or customs guidance."
    }
  },
  zh: {
    translation: {
      "brandName": "Arham Exim",
      "tagline": "精准 · 合规 · 全球化",
      "welcomeTitle": "欢迎来到 Arham Exim",
      "heroTitle": "通过专家物流解决方案连接世界",
      "heroSubtitle": "Arham Exim 是领先的物流和供应链解决方案提供商，专注于高效且具成本效益的运输、仓储和分销服务。我们提供企业级物流解决方案，通过 AI 驱动的精准度和门到门可靠性连接印度、中国和世界。",
      "getStarted": "获取报价",
      "talkToAi": "咨询 AI 助手",
      "services": "核心服务",
      "about": "关于我们",
      "contactUs": "联系我们",
      "gallery": "图库",
      "helpCenter": "帮助中心",
      "admin": "管理后台",
      "chatPrompt": "您好 👋 我可以为您提供物流服务咨询、报价单或报关指导。"
    }
  }
};

const pendingTranslations = new Map<string, Promise<void>>();

const normalizeLang = (lang: string) => (lang || "en").toLowerCase();
const getStoredValue = (lng: string, ns: string, key: string) => {
  const dataByLanguage = i18n.getDataByLanguage(lng) as Record<string, Record<string, string>> | undefined;
  return dataByLanguage?.[ns]?.[key];
};

const queueMissingTranslation = (
  lng: string,
  ns: string,
  key: string,
  fallbackValue?: string
) => {
  const normalized = normalizeLang(lng);
  if (normalized === "en" || normalized.startsWith("en-")) return;

  const base = (fallbackValue && fallbackValue.trim()) ? fallbackValue : key;
  if (!base) return;

  const cacheKey = `${normalized}::${ns}::${key}`;
  if (pendingTranslations.has(cacheKey)) return;

  const task = translateText(base, normalized)
    .then((translated) => {
      const safeValue = translated || base;
      i18n.addResource(normalized, ns, key, safeValue);
    })
    .catch(() => {
      i18n.addResource(normalized, ns, key, base);
    })
    .finally(() => {
      pendingTranslations.delete(cacheKey);
    });

  pendingTranslations.set(cacheKey, task);
};

export const ensureTranslation = (
  lng: string,
  key: string,
  fallbackValue?: string,
  ns: string = "translation"
) => {
  const normalized = normalizeLang(lng);
  if (!key) return;
  if (normalized === "en" || normalized.startsWith("en-")) return;
  const existing = getStoredValue(normalized, ns, key);
  if (typeof existing === "string" && existing.trim().length > 0) return;
  queueMissingTranslation(normalized, ns, key, fallbackValue);
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    keySeparator: false,
    nsSeparator: false,
    saveMissing: true,
    returnEmptyString: false,
    interpolation: {
      escapeValue: false
    },
    react: {
      bindI18n: "languageChanged loaded",
      bindI18nStore: "added"
    },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "preferredLang" // Maintain compatibility with existing storage key
    },
    missingKeyHandler: (lngs, ns, key, fallbackValue) => {
      const allLngs = Array.isArray(lngs) ? lngs : [lngs];
      const lng = allLngs.find((item) => item && item !== "dev") || allLngs[0];
      queueMissingTranslation(lng, ns, key, fallbackValue);
    }
  });

export default i18n;
