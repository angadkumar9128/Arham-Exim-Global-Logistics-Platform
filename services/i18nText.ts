import { useTranslation } from "react-i18next";
import { ensureTranslation } from "../i18n";

type LocalizedString = Record<string, string | undefined>;
type LocalizedArray = Record<string, string[] | undefined>;

const normalizeLang = (lang: string) => (lang || "en").toLowerCase();
const isChinese = (lang: string) => normalizeLang(lang).startsWith("zh");

const pickBaseString = (value: LocalizedString) => {
  if (!value) return "";
  return value.en ?? value.zh ?? Object.values(value).find((v) => typeof v === "string") ?? "";
};

const pickBaseArray = (value: LocalizedArray) => {
  if (!value) return [];
  return value.en ?? value.zh ?? Object.values(value).find((v) => Array.isArray(v)) ?? [];
};

export const useI18nText = () => {
  const { t, i18n } = useTranslation();
  const lang = normalizeLang(i18n.language || "en");
  const zh = isChinese(lang);

  const translateString = (value: string) => {
    if (!value) return "";
    if (!lang.startsWith("en")) {
      ensureTranslation(lang, value, value);
    }
    return t(value, { defaultValue: value, lng: lang });
  };

  const translateLocalized = (value: LocalizedString) => {
    if (!value) return "";
    if (zh && value.zh) return value.zh;
    const base = pickBaseString(value);
    return translateString(base);
  };

  const translateLocalizedArray = (value: LocalizedArray) => {
    if (!value) return [];
    if (zh && value.zh) return value.zh;
    const base = pickBaseArray(value);
    return base.map((item) => translateString(item));
  };

  return { t, translateString, translateLocalized, translateLocalizedArray, lang };
};
