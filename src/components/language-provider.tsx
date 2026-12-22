"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { copy } from "@/lib/content-en";
import type { Copy, Lang } from "@/lib/content";

type LanguageContextValue = {
  lang: Lang;
  t: Copy;
  setLang: (lang: Lang) => void;
};

const STORAGE_KEY = "portfolio-lang";

const LanguageContext = createContext<LanguageContextValue | null>(null);

const readStoredLang = (): Lang | null => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "uk" || stored === "en" ? stored : null;
  } catch {
    return null;
  }
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  // /en is always English; the root path follows the visitor's saved choice.
  const pathname = usePathname();
  const isEnglishPath = pathname === "/en" || pathname.startsWith("/en/");
  const [lang, setLangState] = useState<Lang>(isEnglishPath ? "en" : "uk");

  useEffect(() => {
    if (isEnglishPath) return;
    const stored = readStoredLang();
    if (stored) setLangState(stored);
  }, [isEnglishPath]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      t: copy[lang],
      setLang: (next) => {
        setLangState(next);
        try {
          window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // storage unavailable: language still switches for this visit
        }
      },
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
};
