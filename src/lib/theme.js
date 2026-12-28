const THEME_EVENT = "portfolio-theme-change";

export const isDark = () => document.documentElement.dataset.theme === "dark";

export function subscribeToTheme(onChange) {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}
export function toggleTheme() {
  const next = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch {
    // Theme still applies for this visit.
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}
