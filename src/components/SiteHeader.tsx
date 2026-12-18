"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { href: "/academy", label: "Akademiya" },
  { href: "/training", label: "Mashg‘ulotlar" },
  { href: "/simulator", label: "Simulyator" },
  { href: "/analytics", label: "Natijalar" },
  { href: "/certificates", label: "Sertifikatlar" },
  { href: "/about", label: "Biz haqimizda" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-surface/90 backdrop-blur-2xl transition-colors dark:border-storm-700/45 dark:bg-storm-950/88">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 overflow-hidden rounded-xl border border-line bg-storm-950 shadow-sm transition group-hover:scale-105 dark:border-cyan-400/35">
            <img src="/logo.jpg" alt="CyberAware UZ" className="h-full w-full object-cover" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold tracking-tight text-ink">
              CyberAware<span className="text-sky-600 dark:text-cyan-300">.</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
              UZ · Security Platform
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Asosiy navigatsiya">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-sky-50 text-sky-700 dark:bg-storm-800 dark:text-cyan-300"
                    : "text-ink-muted hover:bg-surface-2/60 hover:text-ink dark:hover:bg-storm-900 dark:hover:text-storm-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-sky-700 dark:bg-cyan-300 dark:text-storm-950 dark:shadow-[0_0_22px_rgba(34,211,238,0.25)] dark:hover:bg-cyan-200"
          >
            Kabinetga kirish
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink lg:hidden dark:border-storm-700 dark:bg-storm-900 dark:text-storm-100"
          aria-label="Menyuni ochish"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-surface px-4 py-4 lg:hidden dark:border-storm-700/60 dark:bg-storm-950">
          <div className="grid gap-1">
            {links.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-sky-50 text-sky-700 dark:bg-storm-800 dark:text-cyan-300"
                      : "text-ink hover:bg-surface-2/60 dark:text-storm-100 dark:hover:bg-storm-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-line pt-3 dark:border-storm-700/60">
            <ThemeToggle />
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white dark:bg-cyan-300 dark:text-storm-950"
            >
              Kabinetga kirish
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
