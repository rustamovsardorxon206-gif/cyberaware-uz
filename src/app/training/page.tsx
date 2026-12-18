"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  KeyRound,
  MailWarning,
  MessageSquareWarning,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";

const MODULES = [
  {
    id: "phishing",
    title: "Phishing hujumlarini aniqlash",
    tag: "ASOSIY",
    duration: "12 daqiqa",
    icon: MailWarning,
    summary:
      "Soxta kirish sahifalari, brend nomiga o‘xshash domenlar (typosquatting) va shoshiltiruvchi xabarlarni ajratish.",
    checklist: [
      "Jo‘natuvchining to‘liq email manzilini ko‘ring (faqat ko‘rinadigan ismga ishonmang)",
      "Havola ustiga bosmasdan manzilini tekshiring (`paypa1` vs `paypal`)",
      "‘10 daqiqada bloklanadi’ kabi qo‘rqituvchi iboralarga aldanmang",
    ],
    question:
      "Noma’lum xatda ‘Hisobingiz bloklandi, darhol kirib tasdiqlang’ deyilsa nima qilasiz?",
    options: [
      "Havolani bosib parolimni kiritaman",
      "Xatdagi havolani bosmayman, rasmiy saytga o‘zim kirib tekshiraman",
      "Xabarni hamkasblarga yuboraman",
    ],
    correctIndex: 1,
  },
  {
    id: "email",
    title: "Email Security — Pochta xavfsizligi",
    tag: "KORPORATIV",
    duration: "10 daqiqa",
    icon: ShieldCheck,
    summary:
      "Xavfli biriktirmalar (`.exe`, `.html`, makroslar), soxta hisob-fakturalar va BEC hujumlaridan himoyalanish.",
    checklist: [
      "Kutilmagan `.zip`, `.html` yoki `.xlsm` fayllarni ochmang",
      "Bank rekvizitlari o‘zgargani haqidagi emailni telefon orqali tasdiqlang",
      "Shubhali xatlarni IT xavfsizlik bo‘limiga xabar qiling",
    ],
    question: "Begona manzildan ‘To‘lov jadvali.xlsm’ fayli kelsa eng to‘g‘ri yo‘l qaysi?",
    options: [
      "Faylni ochib makroslarni yoqaman",
      "Faylni ochmasdan jo‘natuvchini va bo‘limni tekshiraman",
      "Kompyuterni o‘chirib yoqaman",
    ],
    correctIndex: 1,
  },
  {
    id: "telegram",
    title: "Telegram Scams — Messenjer firibgarligi",
    tag: "DOLZARB",
    duration: "8 daqiqa",
    icon: MessageSquareWarning,
    summary:
      "Soxta rahbar akkauntlari, ‘ovoz bering’ havolalari, sovrin botlari va akkaunt o‘g‘irlash usullari.",
    checklist: [
      "Telegram’da 2 bosqichli tekshiruv (Cloud Password) ni yoqing",
      "‘Tanlovda ovoz bering’ degan havolalarda telefon raqam va kod kiritmang",
      "Rahbar nomidan kelgan shoshilinch pul so‘rovini qo‘ng‘iroq bilan tekshiring",
    ],
    question: "Tanishingiz Telegram’dan ‘Shu havolada menga ovoz bervor’ deb yozsa nima qilish kerak?",
    options: [
      "Kirib Telegram kodimni kiritaman",
      "Tanishimning o‘ziga qo‘ng‘iroq qilib yoki ovozli xabar bilan tekshiraman",
      "Barcha guruhlarga tarqataman",
    ],
    correctIndex: 1,
  },
  {
    id: "sms",
    title: "SMS Fraud (Smishing)",
    tag: "MOBIL",
    duration: "7 daqiqa",
    icon: Smartphone,
    summary:
      "Posilka, jarima, keshbek yoki bank kartasi bahonasida keladigan soxta SMS xabarlarni tanish.",
    checklist: [
      "SMS orqali kelgan qisqa havolalarga karta ma’lumotlarini kiritmang",
      "Tasdiqlash (OTP) kodini hech kimga, hatto ‘bank xodimiga’ ham aytmang",
      "Rasmiy ilovalarning o‘zidan bildirishnomalarni tekshiring",
    ],
    question: "‘Bank xodimi’ qo‘ng‘iroq qilib SMS kodni so‘rasa nima qilasiz?",
    options: [
      "Kod muddati tugamasdan aytaman",
      "Suhbatni darhol to‘xtataman va bankning rasmiy raqamiga qo‘ng‘iroq qilaman",
      "Karta raqamimni ham qo‘shib beraman",
    ],
    correctIndex: 1,
  },
  {
    id: "password",
    title: "Password Security — Parol va 2FA",
    tag: "TEXNIK",
    duration: "9 daqiqa",
    icon: KeyRound,
    summary:
      "Kuchli parollar yaratish, parol menejeridan foydalanish va MFA/2FA himoyasini sozlash.",
    checklist: [
      "Har bir muhim tizim uchun alohida, kamida 12 belgili parol ishlating",
      "Ish pochtasi parolini shaxsiy saytlarda takrorlamang",
      "Authenticator ilovasi orqali 2FA ni yoqing",
    ],
    question: "Eng xavfsiz parol strategiyasi qaysi?",
    options: [
      "Bitta murakkab parolni hamma saytda ishlatish",
      "Har bir xizmat uchun alohida uzun parol + 2FA yoqish",
      "Tug‘ilgan kun va ismni birlashtirish",
    ],
    correctIndex: 1,
  },
  {
    id: "social",
    title: "Social Engineering — Ijtimoiy muhandislik",
    tag: "PSIXOLOGIYA",
    duration: "10 daqiqa",
    icon: Users,
    summary:
      "Qo‘rquv, shoshilinchlik, hokimiyat bosimi va soxta yordam takliflari orqali aldash usullari.",
    checklist: [
      "‘Maxfiy’, ‘zudlik bilan’, ‘hech kimga aytmang’ iboralari — xavf signali",
      "Ofisga begona USB fleshka yoki tasdiqlanmagan mehmonlarni kiritmang",
      "Shubhali holatda rasmiy ichki kanaldan qayta tasdiqlang",
    ],
    question: "Ijtimoiy muhandislik hujumining asosiy quroli nima?",
    options: [
      "Faqat murakkab viruslar",
      "Insonning shoshilishi, ishonchi yoki qo‘rquvidan foydalanish",
      "Internet tezligini pasaytirish",
    ],
    correctIndex: 1,
  },
];

export default function TrainingPage() {
  const [activeId, setActiveId] = useState(MODULES[0].id);
  const [selectedOption, setSelectedOption] = useState<Record<string, number>>({});

  const active = MODULES.find((m) => m.id === activeId) || MODULES[0];
  const Icon = active.icon;
  const chosen = selectedOption[active.id];

  const completedCount = MODULES.filter((m) => selectedOption[m.id] === m.correctIndex).length;
  const progressPct = Math.round((completedCount / MODULES.length) * 100);

  return (
    <MarketingShell>
      <PageIntro
        eyebrow="TRAINING / 02"
        title={
          <>
            Amaliy{" "}
            <span className="text-[#0066E6] dark:text-cyan-300">mashg‘ulotlar</span> markazi
          </>
        }
        description="Har bir yo‘nalish bo‘yicha asosiy qoidalarni takrorlang va tezkor nazorat savoli orqali bilimingizni mustahkamlang."
      >
        <div className="mt-6 max-w-md rounded-2xl border border-line bg-surface p-4 shadow-sm dark:border-storm-800 dark:bg-storm-900">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-ink">Mashg‘ulot jarayoni</span>
            <span className="tabular-nums text-[#0066E6] dark:text-cyan-300">
              {completedCount} / {MODULES.length} ({progressPct}%)
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2 dark:bg-storm-950">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0066E6] to-violet-500 transition-all duration-300 dark:from-cyan-400 dark:to-[#4B93F2]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.3fr]">
          <div className="space-y-3">
            {MODULES.map((m) => {
              const MIcon = m.icon;
              const isSelected = m.id === active.id;
              const passed = selectedOption[m.id] === m.correctIndex;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveId(m.id)}
                  className={`flex min-h-[68px] w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? "border-[#0066E6] bg-[#E3F2FD]/75 shadow-sm dark:border-cyan-400/60 dark:bg-[#0B4394]/35"
                      : "border-line bg-surface hover:border-[#0066E6]/40 dark:border-storm-800 dark:bg-storm-900 dark:hover:border-storm-500"
                  }`}
                >
                  <span className="neon-icon-box">
                    <MIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0066E6] dark:text-cyan-300">
                        {m.tag} · {m.duration}
                      </span>
                      {passed && (
                        <span className="text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300">
                          ✓ Bajarildi
                        </span>
                      )}
                    </div>
                    <h2 className="mt-1 text-sm font-extrabold text-ink">{m.title}</h2>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-8 dark:border-storm-800 dark:bg-storm-900">
            <div className="flex items-center gap-3.5">
              <span className="neon-icon-box h-12 w-12">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0066E6] dark:text-cyan-300">
                  {active.tag} · {active.duration}
                </span>
                <h2 className="text-xl font-black text-ink">{active.title}</h2>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-ink-muted">{active.summary}</p>

            <div className="mt-6 rounded-2xl border border-line/80 bg-canvas p-5 dark:border-storm-800 dark:bg-storm-950/75">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">
                Asosiy himoya qoidalari
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-ink">
                {active.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0066E6] dark:text-cyan-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="mt-6 rounded-2xl border border-line/80 bg-surface-2/35 p-5 dark:border-storm-800 dark:bg-storm-950/50"
              aria-live="polite"
            >
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                Tezkor nazorat savoli
              </p>
              <p className="mt-2 text-sm font-bold text-ink">{active.question}</p>
              <div className="mt-3.5 space-y-2.5">
                {active.options.map((opt, idx) => {
                  const isChosen = chosen === idx;
                  const isCorrect = idx === active.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setSelectedOption((prev) => ({ ...prev, [active.id]: idx }))
                      }
                      className={`flex min-h-[46px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-xs font-semibold transition ${
                        isChosen
                          ? isCorrect
                            ? "border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-400/60 dark:bg-emerald-500/20 dark:text-emerald-100"
                            : "border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-400/60 dark:bg-rose-500/20 dark:text-rose-100"
                          : "border-line bg-surface text-ink hover:border-[#0066E6]/50 dark:border-storm-800 dark:bg-storm-900 dark:text-storm-100 dark:hover:border-[#4B93F2]"
                      }`}
                    >
                      <span>{opt}</span>
                      {isChosen && (
                        <span className="shrink-0 font-extrabold">
                          {isCorrect ? "To‘g‘ri ✓" : "Xato ✕"}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/simulator"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-canvas px-4 py-2.5 text-xs font-bold text-ink transition hover:bg-surface-2 dark:border-storm-800 dark:bg-storm-800 dark:text-storm-100"
              >
                <ShieldAlert className="h-4 w-4 text-[#0066E6] dark:text-cyan-300" />
                Simulyatorda sinash
              </Link>
              <Link
                href="/login"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0066E6] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#0B4394] dark:bg-[#4B93F2]"
              >
                Rasmiy testga o‘tish <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
