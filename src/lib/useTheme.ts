import { useCallback, useEffect, useSyncExternalStore } from "react";

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";
const listeners = new Set<() => void>();

function readStoredTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

let currentTheme: Theme = typeof window === "undefined" ? "system" : readStoredTheme();

function systemPrefersDark(): boolean {
  return typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia(DARK_QUERY).matches
    : false;
}

/** Aplica el tema al <html>: "system" quita el atributo y deja actuar a prefers-color-scheme. */
function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
}

function persistTheme(theme: Theme) {
  try {
    if (theme === "system") window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Sin localStorage el tema funciona igual durante la visita; solo no se recuerda.
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setStoreTheme(theme: Theme) {
  currentTheme = theme;
  applyTheme(theme);
  persistTheme(theme);
  listeners.forEach((listener) => listener());
}

/** Tema actual (claro, oscuro o sistema), el tema efectivo y la función para cambiarlo. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, () => currentTheme, () => "system" as Theme);
  const prefersDark = useSyncExternalStore(
    (onChange) => {
      if (typeof window.matchMedia !== "function") return () => undefined;
      const media = window.matchMedia(DARK_QUERY);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    systemPrefersDark,
    () => false,
  );

  // Mantiene el <html> sincronizado si otro código cambió el atributo
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setTheme = useCallback((next: Theme) => setStoreTheme(next), []);
  const resolvedTheme: ResolvedTheme =
    theme === "system" ? (prefersDark ? "dark" : "light") : theme;

  return { theme, resolvedTheme, setTheme };
}

/** Solo para pruebas: vuelve a leer el tema guardado. */
export function resetThemeStoreForTests() {
  currentTheme = readStoredTheme();
  listeners.forEach((listener) => listener());
}
