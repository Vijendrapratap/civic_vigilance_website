"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("cv-theme", next ? "dark" : "light");
    } catch {
      // ignore storage restrictions
    }
  };

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className="h-9 w-9 rounded-full border border-border flex items-center justify-center opacity-60"
      >
        <Moon className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to daylight paper mode" : "Switch to midnight mode"}
      title={isDark ? "Daylight edition" : "Midnight edition"}
      className="h-9 px-3 rounded-full border border-border bg-surface-elevated/80 hover:border-emerald-civic text-ink flex items-center gap-1.5 text-xs font-mono tracking-tight transition-colors duration-200 cursor-pointer"
    >
      {isDark ? (
        <>
          <Sun className="h-3.5 w-3.5 text-saffron-civic" />
          <span className="hidden sm:inline">Day</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-ink" />
          <span className="hidden sm:inline">Midnight</span>
        </>
      )}
    </button>
  );
}
export default ThemeToggle;
