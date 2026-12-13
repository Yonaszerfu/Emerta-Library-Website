import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { LANG_LABELS, SUPPORTED_LANGS, TRANSLATIONS } from "./translations.js";
import { track } from "../utils/analytics.js";

const LanguageContext = createContext(null);

export function detectInitialLanguage() {
  try {
    const saved = localStorage.getItem("emerta-lang");
    if (SUPPORTED_LANGS.includes(saved)) return saved;
  } catch {
    /* ignore storage restrictions */
  }

  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (SUPPORTED_LANGS.includes(urlLang)) return urlLang;

  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("am")) return "am";
  if (nav.startsWith("om")) return "om";
  if (nav.startsWith("so")) return "so";
  return "en";
}

export function translateKey(lang, key, vars = {}) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en || {};
  const fallback = TRANSLATIONS.en || {};
  let text = dict[key] !== undefined ? dict[key] : fallback[key];
  if (text === undefined) return "";
  Object.keys(vars).forEach((k) => {
    text = text.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k]));
  });
  return text;
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => detectInitialLanguage());

  const t = useCallback(
    (key, vars = {}, langOverride) => translateKey(langOverride || language, key, vars),
    [language]
  );

  const setLanguage = useCallback(
    (nextLang) => {
      const normalized = SUPPORTED_LANGS.includes(nextLang) ? nextLang : "en";
      setLanguageState((prev) => {
        if (prev !== normalized) {
          track("language_change", { from: prev, to: normalized });
        }
        return normalized;
      });
      try {
        localStorage.setItem("emerta-lang", normalized);
      } catch {
        /* ignore */
      }
    },
    []
  );

  useEffect(() => {
    document.documentElement.lang = language;
    const title = translateKey(language, "metaTitle");
    const desc = translateKey(language, "metaDescription");
    if (title) document.title = title;
    if (desc) document.querySelector('meta[name="description"]')?.setAttribute("content", desc);
    if (title) document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    if (desc) document.querySelector('meta[property="og:description"]')?.setAttribute("content", desc);
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        supportedLangs: SUPPORTED_LANGS,
        langLabels: LANG_LABELS
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
