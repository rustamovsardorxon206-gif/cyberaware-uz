"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const apply = () => {
      const saved = localStorage.getItem("cyberlearn-theme");
      const isDark = saved ? saved === "dark" : true;
      setDark(isDark);
      document.documentElement.classList.toggle("dark", isDark);
    };
    apply();
    window.addEventListener("cyberlearn-theme-change", apply);
    return () => window.removeEventListener("cyberlearn-theme-change", apply);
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
      className={`relative inline-flex h-9 w-[72px] shrink-0 items-center rounded-full border p-1 transition-all duration-300 ${
        dark
          ? "border-[#3A506B] bg-[#0B132B] shadow-[inset_0_2px_6px_rgba(0,0,0,0.85),0_0_14px_rgba(91,192,222,0.22)]"
          : "border-amber-400/60 bg-slate-900 shadow-[inset_0_2px_6px_rgba(0,0,0,0.75),0_0_14px_rgba(217,119,6,0.35)]"
      }`}
    >
      {/* Left Sun Icon */}
      <span
        className={`z-10 flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${
          !dark ? "text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.9)]" : "text-amber-400/55"
        }`}
      >
        <Sun className="h-4 w-4" />
      </span>

      {/* Right Moon Icon */}
      <span
        className={`z-10 ml-auto flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${
          dark ? "text-[#5BC0DE] drop-shadow-[0_0_8px_rgba(91,192,222,0.9)]" : "text-slate-500"
        }`}
      >
        <Moon className="h-4 w-4" />
      </span>

      {/* Sliding 3D Neon Knob */}
      <span
        className={`pointer-events-none absolute top-1 h-7 w-7 rounded-full transition-all duration-300 ${
          dark
            ? "left-[39px] border border-[#5BC0DE] bg-[#1C2541] shadow-[0_0_12px_rgba(91,192,222,0.75),inset_0_1px_2px_rgba(255,255,255,0.2)]"
            : "left-1 border border-amber-400 bg-[#1C2541] shadow-[0_0_12px_rgba(217,119,6,0.85),inset_0_1px_2px_rgba(255,255,255,0.2)]"
        }`}
      />
    </button>
  );
}
