const DEFAULT = { dark: false, compact: true };
export function readTheme() {
  try { return { ...DEFAULT, ...JSON.parse(localStorage.getItem("theme")) }; } catch { return DEFAULT; }
}
export function applyTheme({ dark, compact }) {
  document.documentElement.classList.toggle("dark", !!dark);
  document.documentElement.classList.toggle("compact", !!compact);
  try { localStorage.setItem("theme", JSON.stringify({ dark, compact })); } catch { /* ignore */ }
}
export const loadTheme = () => applyTheme(readTheme());