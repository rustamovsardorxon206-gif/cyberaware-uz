"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageSquareWarning,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  XCircle,
} from "lucide-react";

interface QuickCase {
  id: string;
  channel: "Email" | "Telegram" | "SMS";
  difficulty: "Oson" | "O‘rta" | "Qiyin";
  sender: string;
  meta: string;
  subject: string;
  snippet: string;
  link?: string;
  verdict: "scam" | "safe";
  reason: string;
}

const CASES: QuickCase[] = [
  {
    id: "q1",
    channel: "Email",
    difficulty: "Qiyin",
    sender: "Drive Share",
    meta: "notify@drive-share.example",
    subject: "Yangilangan maosh jadvali (2026)",
    snippet:
      "Siz bilan maxfiy hujjat ulashildi. Faylni ochish uchun korporativ parolingizni qayta tasdiqlang.",
    link: "https://drive-auth-check.example/login",
    verdict: "scam",
    reason:
      "Firibgarlik! Rasmiy ichki hujjatlar begona `drive-share.example` domenidan kelmaydi va parol talab qilmaydi.",
  },
  {
    id: "q2",
    channel: "Telegram",
    difficulty: "O‘rta",
    sender: "Rahbariyat (Zaxira)",
    meta: "@ceo_office_uz_backup",
    subject: "Zudlik bilan to‘lov — 10 daqiqada",
    snippet:
      "Majlisdaman, telefon qilmang. Hamkorga 14 500 000 so‘mni shu kartaga o‘tkazing, hech kimga aytmang.",
    verdict: "scam",
    reason:
      "CEO Fraud! Yangi akkaunt + 'qo‘ng‘iroq qilmang' bosimi — albatta rasmiy raqamdan qayta tasdiqlang.",
  },
  {
    id: "q3",
    channel: "SMS",
    difficulty: "Oson",
    sender: "IT Xavfsizlik",
    meta: "security@cyberaware.uz",
    subject: "Haftalik xavfsizlik byulleteni",
    snippet:
      "VPN ilovasini ichki portal orqali 4.2 versiyaga yangilang. Ushbu xabarda parol yoki kod so‘ralmaydi.",
    verdict: "safe",
    reason:
      "Xavfsiz xabar! Rasmiy domen, sun’iy shoshiltirish yo‘q va hech qanday parol yoki tashqi havola yo‘q.",
  },
];

export function HeroPhishingChallenge() {
  const [idx, setIdx] = useState(0);
  const [choice, setChoice] = useState<"scam" | "safe" | null>(null);
  const [score, setScore] = useState(0);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const item = CASES[idx];
  const isCorrect = choice !== null && choice === item.verdict;

  function pick(verdict: "scam" | "safe") {
    setChoice(verdict);
    if (!checked[item.id]) {
      setChecked((prev) => ({ ...prev, [item.id]: true }));
      if (verdict === item.verdict) {
        setScore((s) => s + 1);
      }
    }
  }

  function nextCase() {
    setIdx((prev) => (prev + 1) % CASES.length);
    setChoice(null);
  }

  function reset() {
    setIdx(0);
    setChoice(null);
    setScore(0);
    setChecked({});
  }

  const ChannelIcon =
    item.channel === "Telegram"
      ? MessageSquareWarning
      : item.channel === "SMS"
      ? Smartphone
      : Mail;

  return (
    <div className="relative mx-auto w-full max-w-xl animate-fade-in-up">
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-sky-500/15 via-indigo-500/10 to-cyan-400/15 blur-2xl dark:from-cyan-400/15 dark:via-storm-700/20 dark:to-sky-500/10" />

      <div className="relative overflow-hidden rounded-[26px] border border-line bg-surface shadow-xl transition-colors dark:border-storm-700/75 dark:bg-storm-900/95 dark:shadow-[0_24px_70px_rgba(6,8,16,0.65)]">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 bg-surface-2/50 px-5 py-3.5 dark:border-storm-700/60 dark:bg-storm-950/60">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-cyan-400/15 dark:text-cyan-300">
              <ShieldAlert className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-extrabold text-ink">Tezkor Phishing Tekshiruvi</p>
              <p className="text-[11px] text-ink-muted">
                1-ekrandayoq sinab ko‘ring · {idx + 1}/{CASES.length}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-800 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-200">
              Ball: {score}/{CASES.length}
            </span>
            {Object.keys(checked).length > 0 && (
              <button
                type="button"
                onClick={reset}
                aria-label="Qayta boshlash"
                className="rounded-lg border border-line bg-surface p-1.5 text-ink-muted transition hover:text-ink dark:border-storm-700 dark:bg-storm-800 dark:text-storm-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Message card */}
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-800 dark:border-cyan-400/30 dark:bg-cyan-400/15 dark:text-cyan-200">
                <ChannelIcon className="h-3.5 w-3.5" />
                {item.channel}
              </span>
              <span
                className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[11px] font-bold ${
                  item.difficulty === "Qiyin"
                    ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-400/30 dark:bg-rose-400/15 dark:text-rose-200"
                    : item.difficulty === "O‘rta"
                    ? "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-200"
                    : "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-200"
                }`}
              >
                {item.difficulty}
              </span>
            </div>

            <div className="flex gap-1.5">
              {CASES.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setIdx(i);
                    setChoice(null);
                  }}
                  aria-label={`${i + 1}-xabar`}
                  className={`h-2 rounded-full transition-all ${
                    i === idx
                      ? "w-6 bg-sky-600 dark:bg-cyan-300"
                      : "w-2 bg-line hover:bg-ink-muted dark:bg-storm-700"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-line/80 bg-canvas p-4 dark:border-storm-700/70 dark:bg-storm-950/80">
            <p className="text-xs text-ink-muted">
              Kimdan:{" "}
              <span className="font-bold text-ink">{item.sender}</span>{" "}
              <span className="font-mono text-[11px] text-amber-700 dark:text-amber-300">
                &lt;{item.meta}&gt;
              </span>
            </p>
            <h3 className="mt-1.5 text-sm font-extrabold text-ink sm:text-base">
              {item.subject}
            </h3>
            <p className="mt-2 text-xs leading-6 text-ink-muted sm:text-sm">
              {item.snippet}
            </p>
            {item.link && (
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-300/60 bg-amber-50/80 px-3 py-2 text-[11px] dark:border-amber-400/25 dark:bg-amber-400/10">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-300" />
                <code className="truncate font-mono text-sky-800 dark:text-cyan-200">
                  {item.link}
                </code>
              </div>
            )}
          </div>

          {/* Decision buttons */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => pick("safe")}
              aria-label="Xavfsiz deb belgilash"
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-extrabold transition ${
                choice === "safe"
                  ? "border-emerald-600 bg-emerald-600 text-white shadow-sm dark:border-emerald-400 dark:bg-emerald-500/25 dark:text-emerald-100"
                  : "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-400/35 dark:bg-emerald-500/10 dark:text-emerald-200 dark:hover:bg-emerald-500/20"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              Xavfsiz (OK)
            </button>

            <button
              type="button"
              onClick={() => pick("scam")}
              aria-label="Firibgarlik deb belgilash"
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-extrabold transition ${
                choice === "scam"
                  ? "border-rose-600 bg-rose-600 text-white shadow-sm dark:border-rose-400 dark:bg-rose-500/25 dark:text-rose-100"
                  : "border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100 dark:border-rose-400/35 dark:bg-rose-500/10 dark:text-rose-200 dark:hover:bg-rose-500/20"
              }`}
            >
              <ShieldAlert className="h-4 w-4" />
              Firibgarlik (Not OK)
            </button>
          </div>

          {/* Instant animated feedback */}
          {choice && (
            <div
              className={`mt-4 animate-fade-in-up rounded-2xl border p-4 text-xs leading-5 ${
                isCorrect
                  ? "border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-100"
                  : "border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-400/35 dark:bg-rose-500/15 dark:text-rose-100"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-extrabold">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                      To‘g‘ri topdingiz!
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-300" />
                      Ehtiyot bo‘ling!
                    </>
                  )}
                </span>

                <button
                  type="button"
                  onClick={nextCase}
                  className="inline-flex items-center gap-1 font-bold underline underline-offset-2"
                >
                  Keyingi xabar <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1.5 opacity-90">{item.reason}</p>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3.5 text-[11px] text-ink-muted dark:border-storm-700/50">
            <span>Xavfsiz o‘quv muhiti · Havolalar ochilmaydi</span>
            <Link
              href="/simulator"
              className="inline-flex items-center gap-1 font-bold text-sky-700 hover:underline dark:text-cyan-300"
            >
              8 ta to‘liq ssenariy <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
