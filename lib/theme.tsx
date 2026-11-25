"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";

export type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "qrio_theme";

// The theme is the `dark` class on <html>: the boot script in <head> sets it
// before the first paint, and React just follows it.
function watchTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const currentTheme = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light");

export function ThemeProvider({ children }: { children: ReactNode }) {
  // The server can't know the theme, so it renders "light"; the page itself is
  // already the right colour from the class, and only theme-aware bits (the
  // toggle's icon) update once the browser takes over.
  const theme = useSyncExternalStore<Theme>(watchTheme, currentTheme, () => "light");

  function applyTheme(t: Theme) {
    document.documentElement.classList.toggle("dark", t === "dark");
    try { localStorage.setItem(STORAGE_KEY, t); } catch { /* private mode etc. */ }
  }

  function toggle() { applyTheme(theme === "dark" ? "light" : "dark"); }

  return (
    <ThemeContext.Provider value={{ theme, setTheme: applyTheme, toggle }}>
      {/* Framer animations follow the OS "reduce motion" setting too. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within <ThemeProvider>");
  return ctx;
}

/**
 * Inline script body — injected into <head> via Next's <Script> so the right
 * theme is applied BEFORE the first paint, eliminating the flash of wrong theme.
 */
export const themeBootScript = `(function(){try{var t=localStorage.getItem('qrio_theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var d=t==='dark'||(!t&&m);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;
