"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock3,
  Fingerprint,
  KeyRound,
  MailWarning,
  MessageCircleWarning,
  ShieldCheck,
  Users,
  Wifi,
} from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";

type LevelFilter = "BARCHASI" | "BOSHLANG‘ICH" | "O‘RTA" | "ILG‘OR";

const courses = [
  {
    icon: MailWarning,
    level: "BOSHLANG‘ICH" as const,
    time: "15 daqiqa",
    title: "Phishing asoslari",
    desc: "Soxta email, jo‘natuvchi domeni, shubhali havola va zararli ilovalarni aniqlash.",
    topics: ["Sender manzilini tekshirish", "Havolani xavfsiz ko‘rish", "Fayl biriktirmalari"],
  },
  {
    icon: MessageCircleWarning,
    level: "BOSHLANG‘ICH" as const,
    time: "12 daqiqa",
    title: "SMS va messenjer firibgarligi",
    desc: "Smishing, soxta Telegram akkauntlari, sovrin va yetkazib berish firibgarliklari.",
    topics: ["Soxta profil", "Shoshiltiruvchi xabar", "OTP kodni himoyalash"],
  },
  {
    icon: KeyRound,
    level: "O‘RTA" as const,
    time: "18 daqiqa",
    title: "Parol va MFA",
    desc: "Hisoblarni kuchli parol, parol menejeri va ko‘p bosqichli tasdiqlash bilan himoyalash.",
    topics: ["Parol gigiyenasi", "MFA", "Credential stuffing"],
  },
  {
    icon: Users,
    level: "O‘RTA" as const,
    time: "20 daqiqa",
    title: "Social engineering",
    desc: "Ishonchni suiiste’mol qilish, soxta texnik yordam va rahbar nomidan murojaatlarni tanish.",
    topics: ["Pretexting", "Baiting", "CEO fraud"],
  },
  {
    icon: Wifi,
    level: "O‘RTA" as const,
    time: "16 daqiqa",
    title: "Wi-Fi va qurilma xavfsizligi",
    desc: "Jamoat tarmoqlari, yangilanishlar va kundalik qurilma himoyasi.",
    topics: ["Public Wi-Fi", "Yangilanishlar", "Ekran qulfi"],
  },
  {
    icon: Fingerprint,
    level: "ILG‘OR" as const,
    time: "22 daqiqa",
    title: "Ma’lumotlarni himoyalash",
    desc: "Maxfiy ma’lumotlar, ruxsatlar va xavfsiz fayl almashish qoidalari.",
    topics: ["Data classification", "Least privilege", "Secure sharing"],
  },
];

const FILTERS: LevelFilter[] = ["BARCHASI", "BOSHLANG‘ICH", "O‘RTA", "ILG‘OR"];

export default function AcademyPage() {
  const [filter, setFilter] = useState<LevelFilter>("BARCHASI");

  const visible =
    filter === "BARCHASI" ? courses : courses.filter((c) => c.level === filter);

  return (
    <MarketingShell>
      <PageIntro
        eyebrow="CYBER ACADEMY / 01"
        title={
          <>
            Bilimni kuchaytiring.{" "}
            <span className="text-[#0066E6] dark:text-cyan-300">Xavfni kamaytiring.</span>
          </>
        }
        description="Nazariy darslar katalogi: har bir modulni o‘rganing, so‘ng Mashg‘ulotlar va Simulyator bo‘limida bilimingizni sinab ko‘ring."
      >
        <div className="mt-7 flex flex-wrap gap-2.5">
          {FILTERS.map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => setFilter(lv)}
              className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-bold transition ${
                filter === lv
                  ? "bg-[#0066E6] text-white shadow-sm dark:bg-[#4B93F2] dark:text-white"
                  : "border border-line bg-surface text-ink-muted hover:border-[#0066E6]/45 hover:text-ink dark:border-storm-800 dark:bg-storm-900 dark:text-storm-300"
              }`}
            >
              {lv}
            </button>
          ))}
        </div>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-ink">O‘quv katalogi ({visible.length})</h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Nazariyani o‘qing, keyin amaliy mashqqa o‘ting.
            </p>
          </div>
          <Link
            href="/training"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#0066E6] hover:underline dark:text-cyan-300"
          >
            Amaliy mashg‘ulotlar <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((c) => (
            <article
              key={c.title}
              className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#0066E6]/50 hover:shadow-md dark:border-storm-800 dark:bg-storm-900 dark:hover:border-cyan-400/45"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="neon-icon-box h-12 w-12">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span
                    className={`rounded-full border px-3 py-1 text-[10px] font-bold tracking-wider ${
                      c.level === "ILG‘OR"
                        ? "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-400/30 dark:bg-violet-400/15 dark:text-violet-200"
                        : c.level === "O‘RTA"
                        ? "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-200"
                        : "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-200"
                    }`}
                  >
                    {c.level}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{c.desc}</p>

                <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-ink-muted">
                  <Clock3 className="h-3.5 w-3.5" />
                  <span>{c.time}</span>
                  <span>·</span>
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{c.topics.length} mavzu</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {c.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-line/80 bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink-muted dark:border-storm-800 dark:bg-storm-950 dark:text-storm-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-line/60 pt-4 dark:border-storm-800">
                <Link
                  href="/training"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0066E6] transition group-hover:gap-2.5 dark:text-cyan-300"
                >
                  Bilimni mustahkamlash <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/simulator"
                  className="text-xs font-semibold text-ink-muted hover:text-ink dark:hover:text-storm-100"
                >
                  Simulyator
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#BFE0FD] bg-[#E3F2FD]/65 p-6 sm:flex-row sm:items-center dark:border-storm-800 dark:bg-storm-900">
          <div>
            <div className="flex items-center gap-2 text-sm font-extrabold text-ink">
              <ShieldCheck className="h-5 w-5 text-[#0066E6] dark:text-cyan-300" />
              Tashkilotingiz mashg‘ulot tayinladimi?
            </div>
            <p className="mt-1.5 text-xs text-ink-muted">
              Shaxsiy kabinetingizga kirib, sizga biriktirilgan rasmiy kampaniyalarni ko‘ring.
            </p>
          </div>
          <Link
            href="/login"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0066E6] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#0B4394] dark:bg-[#4B93F2]"
          >
            Kabinetga kirish <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
