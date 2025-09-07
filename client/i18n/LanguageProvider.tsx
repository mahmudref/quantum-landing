import { PropsWithChildren, createContext, useContext, useEffect, useMemo, useState } from "react";
import { dirByLang, translations, type Lang } from "./translations";

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: <K extends keyof (typeof translations)["tr"]>(key: K) => (typeof translations)["tr"][K];
  tr: typeof translations["tr"];
}

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: PropsWithChildren) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "tr";
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved) return saved;
    const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    const hasArabic = prefs.some((l) => l && l.toLowerCase().startsWith("ar"));
    return hasArabic ? "ar" : "tr";
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = dirByLang[lang];
  }, [lang]);

  const value = useMemo<LangContextValue>(() => {
    const dict = translations[lang];
    // simple t that returns full subtree by top-level key
    const t = ((key: any) => dict[key]) as LangContextValue["t"];
    return { lang, setLang, t, tr: dict };
  }, [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
