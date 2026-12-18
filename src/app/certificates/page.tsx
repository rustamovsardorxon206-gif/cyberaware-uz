"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Award, QrCode, Search, ShieldCheck } from "lucide-react";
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

 return (
 <MarketingShell>
 <PageIntro
 eyebrow="CERTIFICATES / 06"
 title={
 <>
 Sertifikat <span className="text-sky-700 dark:text-cyan-300">haqiqiyligini</span> tekshirish
 </>
 }
 description="CyberAware UZ platformasida berilgan har bir sertifikat noyob kod va QR-kodga ega. Kodni kiriting va natijani darhol tekshiring."
 />

 <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
 <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
 <div className="rounded-3xl border border-sky-200 dark:border-cyan-400/25 bg-surface dark:bg-storm-900 p-6 sm:p-8">
 <div className="flex items-center gap-3">
 <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-600 text-white dark:bg-cyan-300 dark:text-storm-950/10 text-sky-700 dark:text-cyan-300">
 <QrCode className="h-5 w-5" />
 </span>
 <div>
 <h2 className="text-lg font-bold text-ink dark:text-storm-100">Sertifikat kodini tekshirish</h2>
 <p className="text-xs text-ink-muted dark:text-storm-300">
 Sertifikat pastki qismida ko‘rsatilgan kodni kiriting
 </p>
 </div>
 </div>

 <form onSubmit={handleCheck} className="mt-6 flex flex-col gap-3 sm:flex-row">
 <div className="relative flex-1">
 <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-ink-muted dark:text-storm-500" />
 <input
 type="text"
 value={code}
 onChange={(e) => setCode(e.target.value)}
 placeholder="Masalan: CYBER-2026-..."
 className="w-full rounded-xl border border-line dark:border-storm-700 bg-canvas dark:bg-storm-950 py-3 pl-10 pr-4 text-sm text-ink dark:text-storm-100 placeholder:text-ink-muted dark:text-storm-500 focus:border-cyan-300/50 focus:outline-none"
 />
 </div>
 <button
 type="submit"
 className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 text-white dark:bg-cyan-300 dark:text-storm-950 px-6 py-3 text-sm font-bold hover:bg-cyan-200"
 >
 Tekshirish <ArrowRight className="h-4 w-4" />
 </button>
 </form>

 <div className="mt-6 rounded-2xl border border-line dark:border-storm-700/70 bg-canvas dark:bg-storm-950 p-4 text-xs leading-6 text-ink-muted dark:text-storm-300">
 Tekshiruv natijasida egasining ismi, tashkilot nomi, topshirilgan kampaniya,
 olingan ball va sertifikat berilgan sana ko‘rsatiladi.
 </div>
 </div>

 <div className="rounded-3xl border border-line dark:border-storm-700/70 bg-surface dark:bg-storm-900 p-6 sm:p-8">
 <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-700 dark:text-emerald-300">
 <Award className="h-5 w-5" />
 </span>
 <h2 className="mt-4 text-lg font-bold text-ink dark:text-storm-100">Sertifikat qanday olinadi?</h2>
 <ul className="mt-4 space-y-3 text-sm text-ink-muted dark:text-storm-300">
 <li className="flex items-start gap-2.5">
 <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-cyan-300" />
 <span>Shaxsiy kabinetda faol o‘quv kampaniyasini boshlang.</span>
 </li>
 <li className="flex items-start gap-2.5">
 <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-cyan-300" />
 <span>Kamida 70% va undan yuqori natija bilan yakunlang.</span>
 </li>
 <li className="flex items-start gap-2.5">
 <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-cyan-300" />
 <span>QR-kodli rasmiy sertifikat avtomatik shakllanadi.</span>
 </li>
 </ul>
 <Link
 href="/login"
 className="mt-6 inline-flex items-center gap-2 rounded-xl border border-sky-300 dark:border-cyan-400/35 bg-sky-600 text-white dark:bg-cyan-300 dark:text-storm-950/10 px-5 py-2.5 text-xs font-bold text-sky-700 dark:text-cyan-200 hover:bg-sky-600 text-white dark:bg-cyan-300 dark:text-storm-950/20"
 >
 Kabinetga kirish <ArrowRight className="h-4 w-4" />
 </Link>
 </div>
 </div>
 </section>
 </MarketingShell>
 );
}
