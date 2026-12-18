"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [dark, setDark] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const sync = () => {
      const saved = localStorage.getItem("cyberlearn-theme");
      const isDark = saved ? saved === "dark" : true;
      setDark(isDark);
      document.documentElement.classList.toggle("dark", isDark);
    };
    sync();
    setMounted(true);
    window.addEventListener("cyberlearn-theme-change", sync);
    return () => window.removeEventListener("cyberlearn-theme-change", sync);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    localStorage.setItem("cyberlearn-theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
    window.dispatchEvent(new Event("cyberlearn-theme-change"));
  }

  return (
    <button
      onClick={toggle}
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={dark ? "Yorug‘ rejimga o‘tish" : "Qorong‘u rejimga o‘tish"}
      className={`relative inline-flex h-9 w-[68px] shrink-0 items-center rounded-full border p-1 transition-all duration-300 ${
        !mounted || dark
          ? "border-storm-700 bg-storm-900 shadow-inner"
          : "border-amber-300 bg-amber-50 shadow-inner"
      }`}
    >
      <span
        className={`z-10 flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-300 ${
          mounted && !dark ? "text-amber-600" : "text-storm-500"
        }`}
      >
        <Sun className="h-3.5 w-3.5" />
      </span>

      <span
        className={`z-10 ml-auto flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-300 ${
          !mounted || dark ? "text-cyan-300" : "text-slate-400"
        }`}
      >
        <Moon className="h-3.5 w-3.5" />
      </span>

      <span
        className={`pointer-events-none absolute top-1 h-7 w-7 rounded-full shadow-sm transition-all duration-300 ${
          !mounted || dark
            ? "left-[35px] border border-cyan-400/50 bg-storm-800"
            : "left-1 border border-amber-400/60 bg-white"
        }`}
      />
    </button>
  );
}
