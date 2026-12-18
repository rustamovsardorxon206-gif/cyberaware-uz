"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, QrCode, Search, ShieldCheck } from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";

export default function CertificatesPage() {
  const [code, setCode] = useState("");
  const router = useRouter();

  function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = code.trim();
    if (!cleaned) return;
    router.push(`/verify/${encodeURIComponent(cleaned)}`);
  }

  const previewCode = code.trim() || "CERT-2026-1001";

  return (
    <MarketingShell>
      <PageIntro
        eyebrow="CERTIFICATES / 06"
        title={
          <>
            Sertifikat{" "}
            <span className="text-[#0066E6] dark:text-cyan-300">haqiqiyligini</span> tekshirish
          </>
        }
        description="CyberAware UZ platformasida berilgan har bir sertifikat noyob kod va QR-kodga ega. Kodni kiriting va natijani darhol tekshiring."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left: Verification Form + Steps */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-8 dark:border-storm-800 dark:bg-storm-900">
              <div className="flex items-center gap-3">
                <span className="neon-icon-box h-11 w-11">
                  <QrCode className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold text-ink">Sertifikat kodini tekshirish</h2>
                  <p className="text-xs text-ink-muted">
                    Sertifikat pastki qismida ko‘rsatilgan unikal kodni kiriting
                  </p>
                </div>
              </div>

              <form onSubmit={handleCheck} className="mt-6 flex flex-col gap-3 sm:flex-row">
                <label htmlFor="cert-code-input" className="sr-only">
                  Sertifikat kodi
                </label>
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-ink-muted" />
                  <input
                    id="cert-code-input"
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Masalan: CERT-2026-1001"
                    className="min-h-[46px] w-full rounded-xl border border-line bg-canvas py-3 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted focus:border-[#0066E6] focus:outline-none dark:border-storm-800 dark:bg-storm-950 dark:text-storm-100 dark:focus:border-[#4B93F2]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0066E6] px-6 py-3 text-sm font-extrabold text-white transition hover:bg-[#0B4394] dark:bg-[#4B93F2]"
                >
                  Tekshirish <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-5 rounded-2xl border border-line/80 bg-canvas p-4 text-xs leading-6 text-ink-muted dark:border-storm-800 dark:bg-storm-950/75">
                Tekshiruv natijasida egasining ismi, tashkilot nomi, topshirilgan kampaniya, olingan
                ball va sertifikat berilgan sana ko‘rsatiladi.
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-surface p-6 shadow-sm dark:border-storm-800 dark:bg-storm-900">
              <h2 className="text-base font-extrabold text-ink">Sertifikat qanday olinadi?</h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-muted">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0066E6] dark:text-cyan-300" />
                  <span>Shaxsiy kabinetda faol o‘quv kampaniyasini boshlang.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0066E6] dark:text-cyan-300" />
                  <span>Kamida 70% va undan yuqori natija bilan yakunlang.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0066E6] dark:text-cyan-300" />
                  <span>QR-kodli rasmiy sertifikat avtomatik shakllanadi.</span>
                </li>
              </ul>
              <Link
                href="/login"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#BFE0FD] bg-[#E3F2FD] px-5 py-2.5 text-xs font-extrabold text-[#0B4394] transition hover:bg-[#BFE0FD]/70 dark:border-cyan-400/35 dark:bg-[#0B4394]/40 dark:text-cyan-200"
              >
                Kabinetga kirish <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right: Official QR Certificate Live Preview */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#BFE0FD] bg-gradient-to-br from-[#E3F2FD]/75 via-surface to-violet-50/50 p-6 shadow-md sm:p-8 dark:border-storm-800 dark:from-[#0B4394]/35 dark:via-storm-900 dark:to-[#161436]">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-line/80 pb-4 dark:border-storm-800">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 overflow-hidden rounded-xl border border-line bg-storm-950">
                    <img src="/logo.jpg" alt="CyberAware UZ" className="h-full w-full object-cover" />
                  </span>
                  <div>
                    <p className="text-xs font-black tracking-tight text-ink">CYBERAWARE UZ</p>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                      Official Certificate Preview
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-200">
                  <CheckCircle2 className="h-3 w-3" /> VERIFIED
                </span>
              </div>

              <div className="mt-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0066E6]/10 text-[#0066E6] dark:bg-cyan-400/15 dark:text-cyan-300">
                  <Award className="h-6 w-6" />
                </span>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#0066E6] dark:text-cyan-300">
                  Muvaffaqiyatli yakunlanganlik sertifikati
                </p>
                <h3 className="mt-2 text-2xl font-black text-ink">
                  Cybersecurity Awareness — 2026
                </h3>
                <p className="mt-2 text-xs text-ink-muted">
                  Phishing, Smishing, Telegram xavfsizligi va ijtimoiy muhandislik bo‘yicha amaliy
                  baholashdan muvaffaqiyatli o‘tgan xodim uchun.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface/90 p-4 dark:border-storm-800 dark:bg-storm-950/80">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                  Tekshiruv kodi
                </p>
                <p className="mt-1 font-mono text-sm font-black text-ink">{previewCode}</p>
                <p className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-300">
                  O‘tish chegarasi: 70%+ · QR himoya
                </p>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-line bg-canvas text-ink dark:border-storm-700 dark:bg-storm-900">
                <QrCode className="h-10 w-10 text-[#0066E6] dark:text-cyan-300" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
