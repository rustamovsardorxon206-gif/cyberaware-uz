import Link from "next/link";
import { Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-line/70 bg-surface text-ink-muted transition-colors dark:border-storm-700/45 dark:bg-storm-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5 text-ink">
            <span className="flex h-9 w-9 overflow-hidden rounded-xl border border-line bg-storm-950 dark:border-cyan-400/30">
              <img src="/logo.jpg" alt="CyberAware UZ" className="h-full w-full object-cover" />
            </span>
            <span className="font-extrabold">
              CyberAware<span className="text-sky-600 dark:text-cyan-300">.</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-ink-muted">
            Raqamli xavfsizlik odatlarini amaliy mashqlar orqali shakllantiring. O‘rganing,
            tekshiring va himoyalaning.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.18em] text-ink">O‘rganish</h3>
          <div className="mt-4 grid gap-3 text-sm">
            <Link className="transition hover:text-sky-600 dark:hover:text-cyan-300" href="/academy">
              Akademiya
            </Link>
            <Link className="transition hover:text-sky-600 dark:hover:text-cyan-300" href="/training">
              Mashg‘ulotlar
            </Link>
            <Link className="transition hover:text-sky-600 dark:hover:text-cyan-300" href="/simulator">
              Phishing simulyatori
            </Link>
            <Link className="transition hover:text-sky-600 dark:hover:text-cyan-300" href="/threats">
              Tahdidlar kutubxonasi
            </Link>
            <Link className="transition hover:text-sky-600 dark:hover:text-cyan-300" href="/guides">
              Qo‘llanmalar
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.18em] text-ink">Platforma</h3>
          <div className="mt-4 grid gap-3 text-sm">
            <Link className="transition hover:text-sky-600 dark:hover:text-cyan-300" href="/analytics">
              Natijalar
            </Link>
            <Link className="transition hover:text-sky-600 dark:hover:text-cyan-300" href="/certificates">
              Sertifikatlar
            </Link>
            <Link className="transition hover:text-sky-600 dark:hover:text-cyan-300" href="/organizations">
              Tashkilotlar
            </Link>
            <Link className="transition hover:text-sky-600 dark:hover:text-cyan-300" href="/about">
              Biz haqimizda
            </Link>
            <Link className="transition hover:text-sky-600 dark:hover:text-cyan-300" href="/help">
              Yordam markazi
            </Link>
            <Link className="transition hover:text-sky-600 dark:hover:text-cyan-300" href="/login">
              Shaxsiy kabinet
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.18em] text-ink">Aloqa</h3>
          <a
            href="mailto:rustamovsardorxon206@gmail.com"
            className="mt-4 inline-flex items-center gap-2 text-sm text-ink transition hover:text-sky-600 dark:hover:text-cyan-300"
          >
            <Mail className="h-4 w-4 shrink-0" /> rustamovsardorxon206@gmail.com
          </a>
          <p className="mt-3 text-xs leading-5 text-ink-muted">
            Taklif va savollar uchun{" "}
            <Link href="/contact" className="font-semibold text-sky-600 hover:underline dark:text-cyan-300">
              aloqa sahifasiga
            </Link>{" "}
            o‘ting.
          </p>
        </div>
      </div>

      <div className="border-t border-line/60 dark:border-storm-700/40">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-ink-muted sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} CyberAware UZ · Sardorxon Rustamov</span>
          <span className="inline-flex items-center gap-1.5 font-semibold tracking-wider">
            EDUCATE <span className="text-sky-600 dark:text-cyan-400">·</span> DETECT{" "}
            <span className="text-sky-600 dark:text-cyan-400">·</span> PROTECT
          </span>
        </div>
      </div>
    </footer>
  );
}
