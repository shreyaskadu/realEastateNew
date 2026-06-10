import en from "./en.json";
import ar from "./ar.json";
import type { Translations } from "@/types/translations";

export function getText(lang: string): Translations {
  return (lang === "ar" ? ar : en) as Translations;
}