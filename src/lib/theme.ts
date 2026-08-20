import { useCallback, useEffect, useState } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "mj-theme";

/** Dark is the brand default — a visitor with no stored choice sees dark. */
export const DEFAULT_THEME: Theme = "dark";

/** Ground colour per theme, kept in sync with the tokens in index.css. */
const THEME_COLOR: Record<Theme, string> = {
  dark: "#14110c",
  light: "#fbfaf8",
};

export function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    /* Safari private mode and blocked storage — fall through to the default. */
  }
  return DEFAULT_THEME;
}

/**
 * Applies the theme to <html>. The `transition` flag is off on first paint —
 * animating a theme the user never chose would just look like a bug.
 */
export function applyTheme(theme: Theme, transition = false) {
  const root = document.documentElement;

  if (transition) {
    root.classList.add("theme-transition");
    window.setTimeout(() => root.classList.remove("theme-transition"), 340);
  }

  root.dataset.theme = theme;

  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLOR[theme]);
}

export function useTheme() {
  // The inline script in index.html has already set data-theme before paint,
  // so read from the DOM rather than recomputing and risking a mismatch.
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof document === "undefined") return DEFAULT_THEME;
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  });

  useEffect(() => {
    applyTheme(theme, false);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      applyTheme(next, true);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* Storage unavailable — the choice simply won't persist. */
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}
