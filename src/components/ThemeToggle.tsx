"use client";

import { FiMoon, FiSun } from "react-icons/fi";

const ThemeToggle = () => {
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");

    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Storage can be unavailable in privacy modes; the class toggle still works.
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="flex size-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-muted hover:text-ink"
    >
      <FiMoon className="text-sm dark:hidden" aria-hidden="true" />
      <FiSun className="hidden text-sm dark:block" aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
