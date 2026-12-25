import { useEffect, useState } from "react";

const THEMES = ["system", "light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

function isTheme(value: unknown): value is Theme {
  return THEMES.some(theme => theme === value);
}

/**
 * Use localStorage to store selected theme.
 */
export function useTheme(defaultValue: Theme = "system") {

  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem("theme");
    return isTheme(stored) ? stored : defaultValue;
  });

  // Update localStorage whenever theme changes
  useEffect(() => { localStorage.setItem("theme", theme) }, [theme]);

  // Listen for theme changes in other tabs or windows
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      console.log("storage event ", e.key)
      if (e.key === "theme" && isTheme(e.newValue)) {
        console.log("storage event in")
        setTheme(e.newValue);
      }
    };

    window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener("storage", onStorage) }
  }, []);

  return [theme, setTheme] as const;
}
