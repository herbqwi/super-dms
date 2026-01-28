import ar from "./locales/ar.json";
import en from "./locales/en.json";

export const defaultNS = "translation";

export const resources = {
  en: {
    translation: en,
  },
  ar: {
    translation: ar,
  },
} as const;

export type Locale = keyof typeof resources;
export type Namespace = keyof (typeof resources)[Locale];

export const SUPPORTED_LANGUAGES = Object.keys(resources) as Locale[];
export const RTL_LANGUAGES: Locale[] = ["ar"];
export const LANGUAGE_STORAGE_KEY = "super-admin:language";

export function resolveLocale(language?: string | null): Locale {
  const normalized = language?.split("-")[0];
  if (normalized && SUPPORTED_LANGUAGES.includes(normalized as Locale)) {
    return normalized as Locale;
  }
  return "en";
}

export function getDirection(language: Locale): "ltr" | "rtl" {
  return RTL_LANGUAGES.includes(language) ? "rtl" : "ltr";
}
