const THEME_KEY = "ADMIN_THEME";

export type ThemeMode = "light" | "dark";

export function getThemeMode(): ThemeMode {
  const saved = localStorage.getItem(THEME_KEY);
  return saved === "dark" ? "dark" : "light";
}

export function setThemeMode(mode: ThemeMode) {
  localStorage.setItem(THEME_KEY, mode);
  document.documentElement.setAttribute("data-theme", mode);
}

export function initTheme() {
  const mode = getThemeMode();
  document.documentElement.setAttribute("data-theme", mode);
}