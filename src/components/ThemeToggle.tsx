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
      className="flex size-10 items-center justify-center rounded-full bg-surface-muted text-muted transition-colors hover:bg-surface hover:text-ink min-[800px]:size-8 min-[800px]:bg-transparent min-[800px]:hover:bg-surface-muted"
    >
      <FiMoon className="text-base dark:hidden min-[800px]:text-sm" aria-hidden="true" />
      <FiSun className="hidden text-base dark:block min-[800px]:text-sm" aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
