"use client";

import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from "react";
import type { CMSState, Lang } from "@/lib/types";
import { INITIAL_FACULTY, INITIAL_RESEARCH, INITIAL_NOTICES, INITIAL_EVENTS } from "@/data/site-data";
import { INITIAL_ARTICLES } from "@/data/knowledge-data";

const STORAGE_CMS_KEY = "dce_butex_cms_v1";
const STORAGE_LANG_KEY = "dce_butex_lang_v1";

export const DEFAULT_CMS_STATE: CMSState = {
  faculty: INITIAL_FACULTY,
  research: INITIAL_RESEARCH,
  notices: INITIAL_NOTICES,
  events: INITIAL_EVENTS,
  articles: INITIAL_ARTICLES,
};

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (en: string, bn: string) => string;
  cms: CMSState;
  updateCMS: (updater: (prev: CMSState) => CMSState) => void;
  resetCMS: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [cms, setCms] = useState<CMSState>(DEFAULT_CMS_STATE);
  const [searchOpen, setSearchOpen] = useState(false);

  // Hydrate persisted preferences client-side only
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem(STORAGE_LANG_KEY);
      if (savedLang === "en" || savedLang === "bn") {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      }
      const savedCms = localStorage.getItem(STORAGE_CMS_KEY);
      if (savedCms) {
        const parsed = JSON.parse(savedCms) as Partial<CMSState>;
        setCms({
          faculty: Array.isArray(parsed.faculty) ? parsed.faculty : INITIAL_FACULTY,
          research: Array.isArray(parsed.research) ? parsed.research : INITIAL_RESEARCH,
          notices: Array.isArray(parsed.notices) ? parsed.notices : INITIAL_NOTICES,
          events: Array.isArray(parsed.events) ? parsed.events : INITIAL_EVENTS,
          articles: Array.isArray(parsed.articles) ? parsed.articles : INITIAL_ARTICLES,
        });
      }
    } catch {
      // Gracefully keep defaults if storage is unavailable
    }
  }, []);

  // Global keyboard shortcut for search (Cmd/Ctrl+K)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const t = useCallback(
    (en: string, bn: string) => (lang === "bn" ? bn : en),
    [lang]
  );

  const updateCMS = useCallback((updater: (prev: CMSState) => CMSState) => {
    setCms((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_CMS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const resetCMS = useCallback(() => {
    setCms(DEFAULT_CMS_STATE);
    try {
      localStorage.removeItem(STORAGE_CMS_KEY);
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, t, cms, updateCMS, resetCMS, searchOpen, setSearchOpen }),
    [lang, setLang, t, cms, updateCMS, resetCMS, searchOpen]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProviders");
  return ctx;
}
