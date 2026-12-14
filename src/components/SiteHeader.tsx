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
  { href: "/help", label: "Yordam" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-cyan-300/10 bg-[#050B18]/85 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 overflow-hidden rounded-xl border border-cyan-300/35 bg-[#0a1220] shadow-[0_0_22px_rgba(34,211,238,.18)] transition group-hover:shadow-[0_0_28px_rgba(34,211,238,.35)]">
            <img src="/logo.jpg" alt="CyberAware UZ" className="h-full w-full object-cover" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold tracking-tight text-white">
              CyberAware<span className="text-cyan-300">.</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-200/70">
              UZ · Security Platform
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                  active
                    ? "bg-cyan-400/12 text-cyan-200"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-300 px-4 py-2 text-xs font-bold text-[#04101E] shadow-[0_0_25px_rgba(34,211,238,.25)] transition hover:bg-cyan-200"
          >
            Kabinetga kirish
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 lg:hidden"
          aria-label="Menyuni ochish"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#050B18] px-4 py-4 lg:hidden">
          <div className="grid gap-1">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
            <ThemeToggle />
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-300 px-4 py-2 text-xs font-bold text-[#04101E]"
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
