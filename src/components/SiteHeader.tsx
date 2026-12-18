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
    <header className="cyber-glass sticky top-0 z-50 border-b border-line-subtle transition-colors">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 overflow-hidden rounded-xl border border-line bg-surface-inset shadow-sm transition group-hover:scale-105">
            <img src="/logo.jpg" alt="CyberAware UZ" className="h-full w-full object-cover" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold tracking-tight text-ink">
              CyberAware<span className="text-cyber-cyan">.</span>
            </span>
            <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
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
                    ? "bg-cyber-cyanSoft text-cyber-cyan"
                    : "text-ink-muted hover:bg-surface-hover hover:text-ink"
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
            className="cyber-btn-primary !min-h-[38px] !px-4 !py-2 text-xs"
          >
            Kabinetga kirish
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink transition hover:bg-surface-hover lg:hidden"
          aria-label="Menyuni ochish"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line-subtle bg-surface px-4 py-4 lg:hidden">
          <div className="grid gap-1">
            {links.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "bg-cyber-cyanSoft text-cyber-cyan"
                      : "text-ink hover:bg-surface-hover"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-line-subtle pt-3">
            <ThemeToggle />
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="cyber-btn-primary !min-h-[38px] !px-4 !py-2 text-xs"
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
