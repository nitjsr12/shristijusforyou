"use client";

import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "@/hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  if (!mounted) return null;

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-[100] w-11 h-11 rounded-full glass flex items-center justify-center text-rose-600 dark:text-rose-300 hover:scale-105 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      {theme === "light" ? <FaMoon size={18} /> : <FaSun size={18} />}
    </button>
  );
}
