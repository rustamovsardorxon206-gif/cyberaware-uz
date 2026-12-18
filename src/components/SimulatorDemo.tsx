"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  Mail,
  MessageSquareWarning,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  UserCheck,
  XCircle,
} from "lucide-react";

type Category = "ALL" | "PHISHING" | "TELEGRAM" | "SMS" | "SOCIAL";

interface ScenarioItem {
  id: string;
  category: Exclude<Category, "ALL">;
  channelLabel: string;
  sender: string;
  senderMeta: string;
  subject: string;
  time: string;
  difficulty: "Oson" | "O‘rta" | "Qiyin";
  verdict: "scam" | "safe";
  body: string;
  linkPreview?: string;
  hints: string[];
  explanation: string;
}

const SCENARIOS: ScenarioItem[] = [
  {
    id: "scam-1",
    category: "PHISHING",
    channelLabel: "Email",
    sender: "Drive Share",
    senderMeta: "notify@drive-share.example",
    subject: "Siz bilan hujjat ulashildi: 'Yangilangan maosh jadvali'",
    time: "Bugun 09:45",
    difficulty: "Qiyin",
    verdict: "scam",
    body: "Sizga maxfiy hujjat yuborildi.\nFayl: Yangilangan_maosh_jadvali_2026.xlsx\nAgar ocholmasangiz, tizimga qayta kirib tasdiqlang.",
    linkPreview: "https://drive-auth-check.example/login",
    hints: [
      "Nozik mavzu (maosh/moliya) orqali qiziqish uyg‘otilmoqda",
      "Jo‘natuvchi tashkilotingizning rasmiy domenidan emas",
      "Havola haqiqiy Google Drive yoki kompaniya domeniga mos kelmaydi",
    ],
    explanation:
      "Bu klassik credential harvesting (parol o‘g‘irlash) usuli. Rasmiy ichki hujjatlar begona `drive-share.example` domenidan kelmaydi.",
  },
  {
    id: "safe-1",
    category: "PHISHING",
    channelLabel: "Email",
    sender: "IT Xavfsizlik Bo‘limi",
    senderMeta: "security@cyberaware.uz",
    subject: "Haftalik xavfsizlik byulleteni (parol so‘ralmaydi)",
    time: "Bugun 08:15",
    difficulty: "Oson",
    verdict: "safe",
    body: "Hurmatli hamkasblar, bu hafta VPN ilovasini 4.2 versiyasiga yangilash tavsiya etiladi. Yangilash faqat ichki IT portal orqali amalga oshiriladi. Ushbu xatda parol kiritish talab qilinmaydi.",
    hints: [
      "Jo‘natuvchi rasmiy ichki domendan yozmoqda",
      "Shoshiltirish yoki qo‘rqitish yo‘q",
      "Tashqi shubhali havola yoki parol so‘rovi mavjud emas",
    ],
    explanation:
      "Xabar xavfsiz: rasmiy domen, bosim yo‘q va foydalanuvchidan parol yoki kod kiritish so‘ralmagan.",
  },
  {
    id: "scam-2",
    category: "TELEGRAM",
    channelLabel: "Telegram",
    sender: "Rahbariyat (Yangi akkaunt)",
    senderMeta: "@ceo_office_uz_backup",
    subject: "Zudlik bilan menga yozing — muhim topshiriq",
    time: "Bugun 07:50",
    difficulty: "Qiyin",
    verdict: "scam",
    body: "Salom! Men hozir majlisdaman, telefon qila olmayman. Moliya bo‘limi bilan bog‘liq shoshilinch to‘lov bor, hozircha hech kimga aytmay turing. Men yuborgan karta raqamiga 10 daqiqada o‘tkazma qiling.",
    hints: [
      "Rahbar nomidan yangi/zaxira username ochilgan",
      "‘Hech kimga aytmang’ va ‘10 daqiqada’ kabi psixologik bosim bor",
      "Moliya o‘tkazmasini rasmiy tartibsiz Telegram’da so‘rayapti",
    ],
    explanation:
      "CEO Fraud (rahbar qiyofasiga kirish). Bunday so‘rov kelganda albatta rahbarning eski raqamiga qo‘ng‘iroq qilib tasdiqlash shart.",
  },
  {
    id: "scam-3",
    category: "SMS",
    channelLabel: "SMS",
    sender: "PostExpress-UZ",
    senderMeta: "+998 90 000 11 22",
    subject: "Posilka yetkazilmadi — manzilni tasdiqlang",
    time: "Kecha 19:20",
    difficulty: "O‘rta",
    verdict: "scam",
    body: "Sizning nomingizga kelgan posilka manzil xatosi tufayli omborda qoldi. 24 soat ichida 12 500 so‘m qayta rasmiylashtirish to‘lovini kiriting, aks holda qaytariladi.",
    linkPreview: "https://uzpost-tracking-pay.example/card",
    hints: [
      "Noma’lum mobil raqamdan yuborilgan",
      "Kichik summa (12 500 so‘m) bahonasida karta ma’lumotlarini kiritishga undayapti",
      "Rasmiy pochta domeni ishlatilmagan",
    ],
    explanation:
      "Smishing (SMS phishing). Firibgarlar kichik to‘lov bahonasida plastik karta raqami va SMS-kodni qo‘lga kiritishga urinadi.",
  },
  {
    id: "safe-2",
    category: "SOCIAL",
    channelLabel: "Email",
    sender: "HR Bo‘limi",
    senderMeta: "hr@cyberaware.uz",
    subject: "Ertaga soat 11:00 da yangi xodimlar uchun tanishuv uchrashuvi",
    time: "Kecha 16:40",
    difficulty: "Oson",
    verdict: "safe",
    body: "Assalomu alaykum! Ertaga 3-qavat majlislar xonasida tanishuv uchrashuvi bo‘lib o‘tadi. Ishtirokingizni ichki taqvimda tasdiqlashingiz mumkin.",
    hints: [
      "Oddiy ish jarayoni, shoshilinch talab yo‘q",
      "Parol, OTP kod yoki bank ma’lumotlari so‘ralmagan",
    ],
    explanation:
      "Oddiy va xavfsiz ichki xabar. Shubhali havola yoki maxfiy ma’lumot so‘rovi yo‘q.",
  },
  {
    id: "scam-4",
    category: "PHISHING",
    channelLabel: "Email",
    sender: "PayPal Security",
    senderMeta: "no-reply@paypa1-alert.example",
    subject: "Hisobingizda shubhali kirish aniqlandi",
    time: "Kecha 14:10",
    difficulty: "O‘rta",
    verdict: "scam",
    body: "Hisobingizga noma’lum qurilmadan kirishga urinish bo‘ldi. Agar bu siz bo‘lmasangiz, 30 daqiqa ichida hisobingizni tasdiqlang, aks holda mablag‘ingiz muzlatiladi.",
    linkPreview: "https://paypa1-verify-secure.example/auth",
    hints: [
      "Typosquatting: `paypal` o‘rniga `paypa1` (1 raqami) ishlatilgan",
      "‘Mablag‘ muzlatiladi’ degan tahdid bilan shoshiltiryapti",
    ],
    explanation:
      "Domen nomidagi harfni raqamga almashtirish (`l` -> `1`) — eng ko‘p uchraydigan phishing nayranglaridan biri.",
  },
  {
    id: "scam-5",
    category: "TELEGRAM",
    channelLabel: "Telegram",
    sender: "CyberBonus Bot",
    senderMeta: "@uz_bank_sovga_bot",
    subject: "Davlat dasturi bo‘yicha 1 500 000 so‘m yutuq!",
    time: "2 kun oldin",
    difficulty: "Oson",
    verdict: "scam",
    body: "Tabriklaymiz! Sizning raqamingizga 1 500 000 so‘m keshbek ajratildi. Pulni olish uchun karta raqamingizni va telefonga kelgan 6 xonali tasdiqlash kodini kiriting.",
    hints: [
      "Hech qanday rasmiy tashkilot Telegram bot orqali sovrin tarqatmaydi",
      "Karta raqami va 6 xonali SMS OTP kod so‘ralmoqda",
    ],
    explanation:
      "OTP kodni hech qachon hech kimga bermaslik kerak — bu kod pul yechib olishni tasdiqlaydi, tushirishni emas.",
  },
  {
    id: "safe-3",
    category: "SOCIAL",
    channelLabel: "Email",
    sender: "Loyiha menejeri",
    senderMeta: "pm@cyberaware.uz",
    subject: "Sprint demo vaqti 15:00 ga ko‘chirildi",
    time: "2 kun oldin",
    difficulty: "Oson",
    verdict: "safe",
    body: "Salom jamoa, bugungi sprint demo uchrashuvi 14:00 dan 15:00 ga ko‘chirildi. Savollar bo‘lsa ichki chatda yozing.",
    hints: [
      "Kontekst aniq va odatiy ish jarayoniga mos",
      "Tashqi havola yoki fayl yuklash talabi yo‘q",
    ],
    explanation:
      "Xavfsiz xabar. Kontekst to‘g‘ri va hech qanday manipulyatsiya belgilari yo‘q.",
  },
];

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "ALL", label: "Barchasi (8)" },
  { id: "PHISHING", label: "Phishing Email" },
  { id: "TELEGRAM", label: "Telegram Scams" },
  { id: "SMS", label: "SMS Fraud" },
  { id: "SOCIAL", label: "Social Engineering" },
];

function channelBadgeClass(channel: string) {
  if (channel === "Telegram") {
    return "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-200";
  }
  if (channel === "SMS") {
    return "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-200";
  }
  return "border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-400/30 dark:bg-indigo-400/15 dark:text-indigo-200";
}

function difficultyBadgeClass(diff: ScenarioItem["difficulty"]) {
  if (diff === "Qiyin") {
    return "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-400/30 dark:bg-rose-400/15 dark:text-rose-200";
  }
  if (diff === "O‘rta") {
    return "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-200";
  }
  return "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-200";
}

export function SimulatorDemo() {
  const [category, setCategory] = useState<Category>("ALL");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const [answers, setAnswers] = useState<Record<string, "scam" | "safe">>({});
  const [showHints, setShowHints] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCENARIOS.filter((item) => {
      if (category !== "ALL" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.subject.toLowerCase().includes(q) ||
        item.sender.toLowerCase().includes(q) ||
        item.senderMeta.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const active =
    filtered.find((x) => x.id === selectedId) || filtered[0] || SCENARIOS[0];

  const userChoice = answers[active.id] || null;
  const isCorrect = userChoice !== null && userChoice === active.verdict;

  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.entries(answers).filter(([id, ans]) => {
    const found = SCENARIOS.find((s) => s.id === id);
    return found && found.verdict === ans;
  }).length;
  const scorePoints = correctCount * 100;

  function choose(ans: "scam" | "safe") {
    setAnswers((prev) => ({ ...prev, [active.id]: ans }));
  }

  function resetAll() {
    setAnswers({});
    setCategory("ALL");
    setQuery("");
    setSelectedId(SCENARIOS[0].id);
  }

  function channelIcon(cat: ScenarioItem["category"]) {
    if (cat === "TELEGRAM")
      return <MessageSquareWarning className="h-3.5 w-3.5 text-sky-600 dark:text-cyan-300" />;
    if (cat === "SMS")
      return <Smartphone className="h-3.5 w-3.5 text-amber-600 dark:text-amber-300" />;
    if (cat === "SOCIAL")
      return <UserCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-300" />;
    return <Mail className="h-3.5 w-3.5 text-indigo-600 dark:text-sky-300" />;
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-lg transition-colors dark:border-storm-700/75 dark:bg-storm-900 dark:shadow-[0_20px_70px_rgba(6,8,16,0.55)]">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/80 bg-surface-2/45 px-5 py-4 dark:border-storm-700/60 dark:bg-storm-950/60">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-cyan-400/15 dark:text-cyan-300">
            <ShieldAlert className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-extrabold text-ink">Detect Scam Lab — Inbox Simulator</p>
            <p className="text-xs text-ink-muted">
              Haqiqiy havolalar ochilmaydi. Xabarni tahlil qilib, OK (Xavfsiz) yoki Not OK (Firibgarlik) ni tanlang.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-800 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-200">
            {scorePoints} ball · {correctCount}/{answeredCount || SCENARIOS.length}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-ink transition hover:bg-surface-2 dark:border-storm-700 dark:bg-storm-800 dark:text-storm-100"
            >
              <RotateCcw className="h-3 w-3" /> Qayta
            </button>
          )}
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/80 bg-canvas/70 px-5 py-3 dark:border-storm-700/60 dark:bg-storm-950/40">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                category === c.id
                  ? "bg-sky-600 text-white shadow-sm dark:bg-cyan-300 dark:text-storm-950"
                  : "border border-line bg-surface text-ink-muted hover:border-sky-400/50 hover:text-ink dark:border-storm-700/70 dark:bg-storm-900 dark:text-storm-300 dark:hover:bg-storm-800"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-ink-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Mavzu yoki jo‘natuvchi..."
            className="w-full rounded-xl border border-line bg-surface py-1.5 pl-8 pr-3 text-xs text-ink placeholder:text-ink-muted focus:border-sky-500 focus:outline-none dark:border-storm-700 dark:bg-storm-950 dark:text-storm-100 dark:focus:border-cyan-400"
          />
        </div>
      </div>

      {/* Split View: Inbox List + Message Inspector */}
      <div className="grid gap-0 lg:grid-cols-[0.95fr_1.15fr]">
        {/* Left List */}
        <div className="max-h-[560px] divide-y divide-line/60 overflow-y-auto border-b border-line/80 bg-canvas/50 lg:border-b-0 lg:border-r dark:divide-storm-700/50 dark:border-storm-700/60 dark:bg-storm-950/55">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs text-ink-muted">
              Qidiruv bo‘yicha xabar topilmadi.
            </div>
          ) : (
            filtered.map((item) => {
              const chosen = answers[item.id];
              const ok = chosen && chosen === item.verdict;
              const isActive = active.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition ${
                    isActive
                      ? "border-l-[3px] border-l-sky-600 bg-sky-50/90 dark:border-l-cyan-300 dark:bg-storm-800/80"
                      : "hover:bg-surface-2/50 dark:hover:bg-storm-900/70"
                  }`}
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface dark:border-storm-700 dark:bg-storm-900">
                    {channelIcon(item.category)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-extrabold text-ink">
                        {item.subject}
                      </span>
                      <span className="shrink-0 text-[10px] font-medium text-ink-muted">
                        {item.time}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-ink-muted">
                      {item.sender} · {item.senderMeta}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-bold ${channelBadgeClass(
                          item.channelLabel
                        )}`}
                      >
                        {item.channelLabel}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-bold ${difficultyBadgeClass(
                          item.difficulty
                        )}`}
                      >
                        {item.difficulty}
                      </span>
                      {chosen && (
                        <span
                          className={`text-[10px] font-extrabold ${
                            ok
                              ? "text-emerald-700 dark:text-emerald-300"
                              : "text-rose-700 dark:text-rose-300"
                          }`}
                        >
                          {ok ? "✓ To‘g‘ri" : "✕ Xato"}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail Pane */}
        <div className="bg-surface p-5 sm:p-7 dark:bg-storm-900">
          <div className="rounded-2xl border border-line/80 bg-canvas p-5 dark:border-storm-700/70 dark:bg-storm-950/70">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs text-ink-muted">
                  Kimdan:{" "}
                  <span className="font-bold text-ink">{active.sender}</span>{" "}
                  <span className="font-mono text-amber-700 dark:text-amber-300">
                    &lt;{active.senderMeta}&gt;
                  </span>
                </p>
                <h3 className="mt-1.5 text-base font-extrabold text-ink">{active.subject}</h3>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${channelBadgeClass(
                    active.channelLabel
                  )}`}
                >
                  {active.channelLabel}
                </span>
                <span
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${difficultyBadgeClass(
                    active.difficulty
                  )}`}
                >
                  {active.difficulty}
                </span>
              </div>
            </div>

            <div className="mt-4 whitespace-pre-line rounded-xl border border-line/70 bg-surface p-4 text-sm leading-6 text-ink dark:border-storm-700/60 dark:bg-storm-900/90 dark:text-storm-100">
              {active.body}
              {active.linkPreview && (
                <div className="mt-3 rounded-lg border border-amber-300/70 bg-amber-50 px-3 py-2 text-xs dark:border-amber-400/25 dark:bg-amber-400/10">
                  <span className="font-semibold text-amber-900 dark:text-amber-200">
                    Havola manzili:{" "}
                  </span>
                  <code className="break-all font-mono text-sky-800 dark:text-cyan-200">
                    {active.linkPreview}
                  </code>
                </div>
              )}
            </div>

            {showHints && (
              <div className="mt-4 rounded-xl border border-line/70 bg-surface-2/40 p-3.5 dark:border-storm-700/60 dark:bg-storm-900/60">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-muted">
                  Nimaga e’tibor berish kerak?
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-ink dark:text-storm-100">
                  {active.hints.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-300" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => choose("safe")}
                  aria-label="Xabarni xavfsiz deb belgilash"
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-extrabold transition ${
                    userChoice === "safe"
                      ? "border-emerald-600 bg-emerald-600 text-white shadow-sm dark:border-emerald-400 dark:bg-emerald-500/25 dark:text-emerald-100"
                      : "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-400/35 dark:bg-emerald-500/10 dark:text-emerald-200 dark:hover:bg-emerald-500/20"
                  }`}
                >
                  <ShieldCheck className="h-4 w-4" /> OK (Xavfsiz)
                </button>

                <button
                  type="button"
                  onClick={() => choose("scam")}
                  aria-label="Xabarni firibgarlik deb belgilash"
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-extrabold transition ${
                    userChoice === "scam"
                      ? "border-rose-600 bg-rose-600 text-white shadow-sm dark:border-rose-400 dark:bg-rose-500/25 dark:text-rose-100"
                      : "border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100 dark:border-rose-400/35 dark:bg-rose-500/10 dark:text-rose-200 dark:hover:bg-rose-500/20"
                  }`}
                >
                  <ShieldAlert className="h-4 w-4" /> Not OK (Firibgarlik)
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowHints((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink-muted transition hover:text-ink dark:border-storm-700 dark:bg-storm-900 dark:text-storm-300"
              >
                {showHints ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showHints ? "Maslahatni yashirish" : "Maslahatni ko‘rsatish"}
              </button>
            </div>

            {userChoice && (
              <div
                className={`mt-4 animate-fade-in-up rounded-xl border p-4 text-xs leading-6 ${
                  isCorrect
                    ? "border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-100"
                    : "border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-400/35 dark:bg-rose-500/15 dark:text-rose-100"
                }`}
              >
                <div className="flex items-center gap-2 font-extrabold">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                      To‘g‘ri topdingiz! (+100 ball)
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-300" />
                      Ehtiyot bo‘ling — noto‘g‘ri javob.
                    </>
                  )}
                </div>
                <p className="mt-1.5 opacity-95">{active.explanation}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
