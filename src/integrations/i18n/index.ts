import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

import {
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  defaultNS,
  resolveLocale,
  resources,
} from "./config";

export { getDirection, type Locale } from "./config";

const detectionOptions = {
  order: ["localStorage", "navigator", "htmlTag"],
  lookupLocalStorage: LANGUAGE_STORAGE_KEY,
  caches: ["localStorage"],
  convertDetectedLanguage: (lng: string) => resolveLocale(lng),
};

if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: "en",
      supportedLngs: SUPPORTED_LANGUAGES,
      defaultNS,
      lng: resolveLocale(i18n.language),
      detection: detectionOptions,
      interpolation: {
        escapeValue: false,
      },
      load: "currentOnly",
      returnNull: false,
      react: {
        useSuspense: false,
      },
    });
}

export { i18n };
