import { create } from "zustand";

// the theme saved last time, or the computer's own theme on the first visit
function getFirstTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// puts data-theme="dark" or "light" on <html>, and index.css picks the colors
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

const usePreferenceStore = create((set) => ({
  theme: getFirstTheme(),
  setTheme: (theme) => {
    localStorage.setItem("theme", theme);
    applyTheme(theme);
    set({ theme: theme });
  },
}));

// runs once when the website opens
applyTheme(usePreferenceStore.getState().theme);

export default usePreferenceStore;
