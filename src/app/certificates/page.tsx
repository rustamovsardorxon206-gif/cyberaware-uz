"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Printer,
  QrCode,
  Search,
  ShieldCheck,
} from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";

export default function CertificatesPage() {
  const [code, setCode] = useState("");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const router = useRouter();

  function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = code.trim();
    if (!cleaned) return;
    router.push(`/verify/${encodeURIComponent(cleaned)}`);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  }

  const previewCode = code.trim() || "CERT-2026-1001";

  return (
    <MarketingShell>
      <div className="no-print">
        <PageIntro
          eyebrow="CERTIFICATES / 06"
          title={
            <>
              Sertifikat <span className="text-cyber-cyan">haqiqiyligini</span> tekshirish
            </>
          }
          description="CyberAware UZ platformasida berilgan har bir sertifikat noyob kod va QR-kodga ega. Kodni kiriting yoki namuna sertifikatni PDF sifatida chop eting."
        />
      </div>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left: Verification Form + Steps */}
          <div className="no-print space-y-6">
            <div className="cyber-card p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="neon-icon-box h-11 w-11">
                  <QrCode className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold text-ink-primary">
                    Sertifikat kodini tekshirish
                  </h2>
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
                    className="cyber-input min-h-[46px] pl-10 font-mono"
                  />
                </div>
                <button type="submit" className="cyber-btn-primary">
                  Tekshirish <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-5 rounded-xl border border-line-subtle bg-surface-inset p-4 text-xs leading-6 text-ink-secondary">
                Tekshiruv natijasida egasining ismi, tashkilot nomi, topshirilgan kampaniya, olingan
                ball va sertifikat berilgan sana ko‘rsatiladi.
              </div>
            </div>

            <div className="cyber-card p-6">
              <h2 className="text-base font-extrabold text-ink-primary">
                Sertifikat qanday olinadi?
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-secondary">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyber-cyan" />
                  <span>Shaxsiy kabinetda faol o‘quv kampaniyasini boshlang.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyber-cyan" />
                  <span>Kamida 70% va undan yuqori natija bilan yakunlang.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyber-cyan" />
                  <span>QR-kodli rasmiy sertifikat avtomatik shakllanadi.</span>
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/login" className="cyber-btn-secondary text-xs">
                  Kabinetga kirish <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="cyber-btn-secondary text-xs"
                >
                  <Printer className="h-4 w-4" /> Chop etish / PDF
                </button>
              </div>
            </div>
          </div>

          {/* Right: Interactive 3D-Tilt Official Printable QR Certificate */}
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="cert-print-card cyber-card flex flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-line-subtle pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 overflow-hidden rounded-xl border border-line bg-storm-950">
                    <img src="/logo.jpg" alt="CyberAware UZ" className="h-full w-full object-cover" />
                  </span>
                  <div>
                    <p className="text-xs font-black tracking-tight text-ink-primary">
                      CYBERAWARE UZ
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                      Official Certificate · Print-Ready
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-status-safe/40 bg-status-safeBg px-2.5 py-1 text-[10px] font-extrabold text-status-safe">
                  <CheckCircle2 className="h-3 w-3" /> VERIFIED
                </span>
              </div>

              <div className="mt-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-cyber-cyanSoft text-cyber-cyan">
                  <Award className="h-6 w-6" />
                </span>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-cyber-cyan">
                  Muvaffaqiyatli yakunlanganlik sertifikati
                </p>
                <h3 className="mt-2 text-2xl font-black tracking-tight text-ink-primary">
                  Cybersecurity Awareness — 2026
                </h3>
                <p className="mt-2 text-xs leading-6 text-ink-secondary">
                  Phishing, Smishing, Telegram xavfsizligi va ijtimoiy muhandislik bo‘yicha amaliy
                  baholashdan muvaffaqiyatli o‘tgan xodim uchun.
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="grid grid-cols-2 gap-4 border-t border-line-subtle pt-4 text-xs">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-ink-muted">Imzo / Mas’ul</p>
                  <p className="mt-1 font-bold text-ink-primary">CyberAware UZ Akademiyasi</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-wider text-ink-muted">Holat</p>
                  <p className="mt-1 font-mono font-bold text-status-safe">70%+ · TASDIQLANGAN</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surface-inset p-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                    Verification ID
                  </p>
                  <p className="mt-1 font-mono text-sm font-black tabular-nums text-ink-primary">
                    {previewCode}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-ink-muted">
                    cyberaware-uz.vercel.app/verify/{previewCode}
                  </p>
                </div>
                <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-line bg-surface">
                  <QrCode className="h-10 w-10 text-cyber-cyan" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
