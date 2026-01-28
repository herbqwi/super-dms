import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function computeTextDirection(text: string): "rtl" | "ltr" {
  const trimmed = text.trim();
  if (!trimmed) {
    return "rtl";
  }
  const rtlPattern = /[\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC]/;
  return rtlPattern.test(trimmed) ? "rtl" : "ltr";
}

export function formatDate(locale: string, date: Date): string {
  return date.toLocaleDateString(locale === "ar" ? "ar-SA" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
