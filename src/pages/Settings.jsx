import { Sun, Moon } from "lucide-react";
import usePreferenceStore from "../store/usePreferenceStore";

function Settings() {
  const theme = usePreferenceStore((state) => state.theme);
  const setTheme = usePreferenceStore((state) => state.setTheme);

  return (
    <main className="settings-page">
      <h1 className="settings-heading">Settings</h1>

      <section className="settings-card">
        <div>
          <h2 className="settings-title">Appearance</h2>
          <p className="settings-text">Choose how SkillForge looks for you</p>
        </div>

        <div className="theme-options">
          <button
            type="button"
            className={theme === "light" ? "theme-button selected" : "theme-button"}
            aria-pressed={theme === "light"}
            onClick={() => setTheme("light")}
          >
            <Sun size={20} /> Light
          </button>

          <button
            type="button"
            className={theme === "dark" ? "theme-button selected" : "theme-button"}
            aria-pressed={theme === "dark"}
            onClick={() => setTheme("dark")}
          >
            <Moon size={20} /> Dark
          </button>
        </div>
      </section>
    </main>
  );
}

export default Settings;
