import { createContext, useContext } from "react";
import type { Lang, PortfolioContent } from "../data/types";

export type LanguageValue = {
  lang: Lang;
  t: PortfolioContent;
  setLang: (lang: Lang) => void;
};

export const LanguageContext = createContext<LanguageValue | null>(null);

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
