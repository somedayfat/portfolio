"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Locale, LocalizedText } from "@/data/profile";

export type ThemeMode = "light" | "dark";
export type SkyMood = "day" | "sunset" | "night";
export type SkyRenderMode = "ascii" | "pixel";

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (text: LocalizedText) => string;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  skyMood: SkyMood;
  setSkyMood: (mood: SkyMood) => void;
  skyRenderMode: SkyRenderMode;
  setSkyRenderMode: (mode: SkyRenderMode) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function getDefaultWibSkyMood(): SkyMood {
  try {
    const now = new Date();
    const hourStr = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      hour: "numeric",
      hour12: false,
    }).format(now);
    const hour = Number(hourStr);
    if (hour >= 6 && hour < 16) return "day";
    if (hour >= 16 && hour < 19) return "sunset";
    return "night";
  } catch {
    return "day";
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("id");
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [skyMood, setSkyMood] = useState<SkyMood>("day");
  const [skyRenderMode, setSkyRenderMode] = useState<SkyRenderMode>("ascii");

  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem("porto-locale") as Locale | null;
      if (savedLocale === "id" || savedLocale === "en") {
        setLocaleState(savedLocale);
      }

      const savedTheme = localStorage.getItem("porto-theme") as ThemeMode | null;
      if (savedTheme === "light" || savedTheme === "dark") {
        setThemeState(savedTheme);
        document.documentElement.setAttribute("data-theme", savedTheme);
      } else {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const initial: ThemeMode = prefersDark ? "dark" : "light";
        setThemeState(initial);
        document.documentElement.setAttribute("data-theme", initial);
      }

      const savedRender = localStorage.getItem("porto-sky-render") as SkyRenderMode | null;
      if (savedRender === "ascii" || savedRender === "pixel") {
        setSkyRenderMode(savedRender);
      }

      setSkyMood(getDefaultWibSkyMood());
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem("porto-locale", next);
      document.documentElement.lang = next;
    } catch {
      // noop
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "id" ? "en" : "id");
  }, [locale, setLocale]);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    try {
      localStorage.setItem("porto-theme", next);
      document.documentElement.setAttribute("data-theme", next);
    } catch {
      // noop
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  const handleSetSkyRenderMode = useCallback((mode: SkyRenderMode) => {
    setSkyRenderMode(mode);
    try {
      localStorage.setItem("porto-sky-render", mode);
    } catch {
      // noop
    }
  }, []);

  const t = useCallback(
    (text: LocalizedText) => (locale === "id" ? text.id : text.en),
    [locale]
  );

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        t,
        theme,
        setTheme,
        toggleTheme,
        skyMood,
        setSkyMood,
        skyRenderMode,
        setSkyRenderMode: handleSetSkyRenderMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within AppProvider");
  }
  return ctx;
}
