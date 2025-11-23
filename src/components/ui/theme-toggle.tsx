"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") {
        setTheme(saved);
        applyTheme(saved);
        return;
      }

      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      const initial = prefersDark ? "dark" : "light";
      setTheme(initial);
      applyTheme(initial);
    } catch (e) {
      // If anything goes wrong (e.g. localStorage disabled), default to light.
      setTheme("light");
      applyTheme("light");
    }
  }, []);

  function applyTheme(t: "light" | "dark") {
    const root = document.documentElement;
    if (t === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("theme", t);
    } catch (e) {
      // ignore
    }
  }

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next as "light" | "dark");
  }

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="group relative inline-block">
        <button
          onClick={toggle}
          aria-pressed={theme === "dark"}
          aria-label="Toggle theme"
          className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-border bg-card text-card-foreground shadow-sm transition hover:scale-105 focus:outline-none focus-visible:ring focus-visible:ring-ring"
        >
          <span className="sr-only">Toggle theme</span>
          {/* simple icons — keeps bundle small */}
          <span className="text-lg" aria-hidden>
            {theme === "dark" ? "🌙" : "🌞"}
          </span>
        </button>

        {/* Tooltip shown on hover */}
        <span className="pointer-events-none absolute right-1/2 translate-x-1/2 -bottom-9 hidden w-max rounded-md bg-popover px-2 py-1 text-sm text-popover-foreground shadow-sm group-hover:block">
          {theme === "dark" ? "Dark mode" : "Light mode"}
        </span>
      </div>
    </div>
  );
}
