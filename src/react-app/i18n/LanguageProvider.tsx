import { type ReactNode, useEffect, useMemo, useState } from "react";
import { en } from "../data/content.en";
import { zh } from "../data/content.zh";
import type { Lang } from "../data/types";
import { LanguageContext } from "./context";

const content = { en, zh } as const;

function initialLang(): Lang {
  try {
    const stored = localStorage.getItem("lang");
    if (stored === "en" || stored === "zh") return stored;
  } catch {
    // Storage can be unavailable (private mode, blocked site data).
  }
  return navigator.language?.toLowerCase().startsWith("zh") ? "zh" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
  }, [lang, t]);

  const value = useMemo(
    () => ({
      lang,
      t,
      setLang: (next: Lang) => {
        try {
          localStorage.setItem("lang", next);
        } catch {
          // Keep the in-memory choice even when it cannot be stored.
        }
        setLangState(next);
      },
    }),
    [lang, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
