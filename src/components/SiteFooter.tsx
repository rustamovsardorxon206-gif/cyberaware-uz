import Link from "next/link";
import { Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-cyan-300/10 bg-[#030814] text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 text-white">
            <span className="flex h-9 w-9 overflow-hidden rounded-xl border border-cyan-300/30 bg-[#0a1220]">
              <img src="/logo.jpg" alt="CyberAware UZ" className="h-full w-full object-cover" />
            </span>
            <span className="font-extrabold">
              CyberAware<span className="text-cyan-300">.</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6">
            Raqamli xavfsizlik odatlarini amaliy mashqlar orqali shakllantiring. O‘rganing,
            tekshiring va himoyalaning.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.18em] text-white">O‘rganish</h3>
          <div className="mt-4 grid gap-3 text-sm">
            <Link className="hover:text-cyan-300" href="/academy">
              Akademiya
            </Link>
            <Link className="hover:text-cyan-300" href="/training">
              Mashg‘ulotlar
            </Link>
            <Link className="hover:text-cyan-300" href="/simulator">
              Phishing simulyatori
            </Link>
            <Link className="hover:text-cyan-300" href="/threats">
              Tahdidlar kutubxonasi
            </Link>
            <Link className="hover:text-cyan-300" href="/guides">
              Qo‘llanmalar
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.18em] text-white">Platforma</h3>
          <div className="mt-4 grid gap-3 text-sm">
            <Link className="hover:text-cyan-300" href="/analytics">
              Natijalar
            </Link>
            <Link className="hover:text-cyan-300" href="/certificates">
              Sertifikatlar
            </Link>
            <Link className="hover:text-cyan-300" href="/organizations">
              Tashkilotlar
            </Link>
            <Link className="hover:text-cyan-300" href="/about">
              Biz haqimizda
            </Link>
            <Link className="hover:text-cyan-300" href="/help">
              Yordam markazi
            </Link>
            <Link className="hover:text-cyan-300" href="/login">
              Shaxsiy kabinet
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.18em] text-white">Aloqa</h3>
          <a
            href="mailto:rustamovsardorxon206@gmail.com"
            className="mt-4 inline-flex items-center gap-2 text-sm hover:text-cyan-300"
          >
            <Mail className="h-4 w-4 shrink-0" /> rustamovsardorxon206@gmail.com
          </a>
          <p className="mt-3 text-xs leading-5 text-slate-600">
            Taklif va savollar uchun{" "}
            <Link href="/contact" className="text-cyan-400 hover:underline">
              aloqa sahifasiga
            </Link>{" "}
            o‘ting.
          </p>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-slate-600 sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} CyberAware UZ · Sardorxon Rustamov</span>
          <span className="inline-flex items-center gap-1">
            EDUCATE <span className="text-cyan-400">·</span> DETECT{" "}
            <span className="text-cyan-400">·</span> PROTECT
          </span>
        </div>
      </div>
    </footer>
  );
}
