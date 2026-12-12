import "server-only";
import type vi from "@/dictionaries/vi.json";

const dictionaries = {
  vi: () => import("@/dictionaries/vi.json").then((m) => m.default),
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
};

export type Locale = keyof typeof dictionaries;
export type Dictionary = typeof vi;

export const locales: Locale[] = ["vi", "en"];
export const defaultLocale: Locale = "vi";

export const hasLocale = (locale: string): locale is Locale =>
  locale in dictionaries;

export const getDictionary = async (locale: Locale): Promise<Dictionary> =>
  dictionaries[locale]();

// Đường dẫn trang chủ của từng ngôn ngữ: tiếng Việt ở "/", tiếng Anh ở "/en".
export const homePath = (locale: Locale) => (locale === "vi" ? "/" : "/en");
