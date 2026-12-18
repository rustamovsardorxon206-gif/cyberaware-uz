"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  Flag,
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
type HotspotKey = "sender" | "auth" | "link" | "urgency";

interface ScenarioItem {
  id: string;
  category: Exclude<Category, "ALL">;
  channelLabel: string;
  sender: string;
  senderMeta: string;
  replyTo?: string;
  spf: "PASS" | "FAIL" | "NONE";
  dkim: "PASS" | "FAIL" | "NONE";
  subject: string;
  time: string;
  difficulty: "Oson" | "O‘rta" | "Qiyin";
  verdict: "scam" | "safe";
  bodySegments: string[];
  linkText?: string;
  linkPreview?: string;
  redFlagHotspots: HotspotKey[];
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
    replyTo: "collector99@free-mail.example",
    spf: "FAIL",
    dkim: "FAIL",
    subject: "Siz bilan hujjat ulashildi: 'Yangilangan maosh jadvali'",
    time: "Bugun 09:45",
    difficulty: "Qiyin",
    verdict: "scam",
    bodySegments: [
      "Sizga maxfiy hujjat yuborildi: Yangilangan_maosh_jadvali_2026.xlsx",
      "Agar ocholmasangiz, 15 daqiqa ichida korporativ parolingizni qayta tasdiqlang.",
    ],
    linkText: "Hujjatni ochish (drive.company.uz/doc)",
    linkPreview: "https://drive-auth-check.example/login?ref=payroll",
    redFlagHotspots: ["sender", "auth", "link"],
    hints: [
      "Jo‘natuvchi va Reply-To manzili tashkilotingiz domeniga mos kelmaydi",
      "SPF va DKIM autentifikatsiyasi FAIL (tasdiqlanmagan)",
      "Ko‘rinadigan matn boshqa, haqiqiy havola esa begona domenga olib boradi",
    ],
    explanation:
      "Bu klassik credential harvesting (parol o‘g‘irlash) usuli. Rasmiy ichki hujjatlar begona `drive-share.example` domenidan kelmaydi va SPF/DKIM xatosi bilan tushmaydi.",
  },
  {
    id: "safe-1",
    category: "PHISHING",
    channelLabel: "Email",
    sender: "IT Xavfsizlik Bo‘limi",
    senderMeta: "security@cyberaware.uz",
    replyTo: "security@cyberaware.uz",
    spf: "PASS",
    dkim: "PASS",
    subject: "Haftalik xavfsizlik byulleteni (parol so‘ralmaydi)",
    time: "Bugun 08:15",
    difficulty: "Oson",
    verdict: "safe",
    bodySegments: [
      "Hurmatli hamkasblar, bu hafta VPN ilovasini 4.2 versiyasiga yangilash tavsiya etiladi.",
      "Yangilash faqat ichki IT portal orqali amalga oshiriladi. Ushbu xatda parol kiritish talab qilinmaydi.",
    ],
    redFlagHotspots: [],
    hints: [
      "Jo‘natuvchi va Reply-To rasmiy ichki domendan (@cyberaware.uz)",
      "SPF va DKIM: PASS (tasdiqlangan)",
      "Tashqi shubhali havola yoki parol so‘rovi mavjud emas",
    ],
    explanation:
      "Xabar xavfsiz: rasmiy domen, SPF/DKIM PASS, bosim yo‘q va foydalanuvchidan parol yoki kod kiritish so‘ralmagan.",
  },
  {
    id: "scam-2",
    category: "TELEGRAM",
    channelLabel: "Telegram",
    sender: "Rahbariyat (Yangi akkaunt)",
    senderMeta: "@ceo_office_uz_backup",
    spf: "NONE",
    dkim: "NONE",
    subject: "Zudlik bilan menga yozing — muhim topshiriq",
    time: "Bugun 07:50",
    difficulty: "Qiyin",
    verdict: "scam",
    bodySegments: [
      "Salom! Men hozir majlisdaman, telefon qila olmayman.",
      "Moliya bo‘limi bilan bog‘liq shoshilinch to‘lov bor, hozircha hech kimga aytmay turing. Men yuborgan karta raqamiga 10 daqiqada o‘tkazma qiling.",
    ],
    redFlagHotspots: ["sender", "urgency"],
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
    spf: "NONE",
    dkim: "NONE",
    subject: "Posilka yetkazilmadi — manzilni tasdiqlang",
    time: "Kecha 19:20",
    difficulty: "O‘rta",
    verdict: "scam",
    bodySegments: [
      "Sizning nomingizga kelgan posilka manzil xatosi tufayli omborda qoldi.",
      "24 soat ichida 12 500 so‘m qayta rasmiylashtirish to‘lovini kiriting, aks holda qaytariladi.",
    ],
    linkText: "uzpost.uz/track",
    linkPreview: "https://uzpost-tracking-pay.example/card",
    redFlagHotspots: ["sender", "link", "urgency"],
    hints: [
      "Noma’lum mobil raqamdan yuborilgan",
      "Kichik summa (12 500 so‘m) bahonasida karta ma’lumotlarini kiritishga undayapti",
      "Yashirin havola rasmiy pochta domeniga tegishli emas",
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
    replyTo: "hr@cyberaware.uz",
    spf: "PASS",
    dkim: "PASS",
    subject: "Ertaga soat 11:00 da yangi xodimlar uchun tanishuv uchrashuvi",
    time: "Kecha 16:40",
    difficulty: "Oson",
    verdict: "safe",
    bodySegments: [
      "Assalomu alaykum! Ertaga 3-qavat majlislar xonasida tanishuv uchrashuvi bo‘lib o‘tadi.",
      "Ishtirokingizni ichki taqvimda tasdiqlashingiz mumkin.",
    ],
    redFlagHotspots: [],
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
    replyTo: "verify@paypa1-alert.example",
    spf: "FAIL",
    dkim: "FAIL",
    subject: "Hisobingizda shubhali kirish aniqlandi",
    time: "Kecha 14:10",
    difficulty: "O‘rta",
    verdict: "scam",
    bodySegments: [
      "Hisobingizga noma’lum qurilmadan kirishga urinish bo‘ldi.",
      "Agar bu siz bo‘lmasangiz, 30 daqiqa ichida hisobingizni tasdiqlang, aks holda mablag‘ingiz muzlatiladi.",
    ],
    linkText: "Hisobni himoyalash (paypal.com/verify)",
    linkPreview: "https://paypa1-verify-secure.example/auth",
    redFlagHotspots: ["sender", "auth", "link", "urgency"],
    hints: [
      "Typosquatting: `paypal` o‘rniga `paypa1` (1 raqami) ishlatilgan",
      "SPF/DKIM FAIL va ‘mablag‘ muzlatiladi’ degan tahdid mavjud",
    ],
    explanation:
      "Domen nomidagi harfni raqamga almashtirish (`l` -> `1`) — eng ko‘p uchraydigan phishing nayranglaridan biri.",
  },
];

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "ALL", label: "Barchasi (6)" },
  { id: "PHISHING", label: "Phishing Email" },
  { id: "TELEGRAM", label: "Telegram Scams" },
  { id: "SMS", label: "SMS Fraud" },
  { id: "SOCIAL", label: "Social Engineering" },
];

export function SimulatorDemo() {
  const [category, setCategory] = useState<Category>("ALL");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const [answers, setAnswers] = useState<Record<string, "scam" | "safe">>({});
  const [flagged, setFlagged] = useState<Record<string, HotspotKey[]>>({});
  const [hoveredLink, setHoveredLink] = useState(false);
  const [showHints, setShowHints] = useState(false);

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
  const activeFlags = flagged[active.id] || [];

  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.entries(answers).filter(([id, ans]) => {
    const found = SCENARIOS.find((s) => s.id === id);
    return found && found.verdict === ans;
  }).length;
  const scorePoints = correctCount * 100;

  function toggleHotspot(spot: HotspotKey) {
    setFlagged((prev) => {
      const curr = prev[active.id] || [];
      const exists = curr.includes(spot);
      return {
        ...prev,
        [active.id]: exists ? curr.filter((x) => x !== spot) : [...curr, spot],
      };
    });
  }

  function choose(ans: "scam" | "safe") {
    setAnswers((prev) => ({ ...prev, [active.id]: ans }));
  }

  function resetAll() {
    setAnswers({});
    setFlagged({});
    setCategory("ALL");
    setQuery("");
    setSelectedId(SCENARIOS[0].id);
  }

  function channelIcon(cat: ScenarioItem["category"]) {
    if (cat === "TELEGRAM") return <MessageSquareWarning className="h-3.5 w-3.5 text-cyber-cyan" />;
    if (cat === "SMS") return <Smartphone className="h-3.5 w-3.5 text-status-warn" />;
    if (cat === "SOCIAL") return <UserCheck className="h-3.5 w-3.5 text-status-safe" />;
    return <Mail className="h-3.5 w-3.5 text-cyber-blue" />;
  }

  return (
    <div className="cyber-card overflow-hidden">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-subtle bg-surface-elevated px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="neon-icon-box">
            <ShieldAlert className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-extrabold text-ink-primary">
              Detect Scam Lab — Real Inbox Simulator
            </p>
            <p className="text-xs text-ink-muted">
              Shubhali qismlarni (Red-Flag Hotspots) bosib belgilang, havola ustiga olib boring va qaror bering.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs font-bold tabular-nums text-cyber-cyan">
            {scorePoints} pts · {correctCount}/{answeredCount || SCENARIOS.length}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-ink-primary transition hover:bg-surface-hover"
            >
              <RotateCcw className="h-3 w-3" /> Qayta
            </button>
          )}
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-subtle bg-surface-inset px-5 py-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                category === c.id
                  ? "bg-cyber-blue text-white shadow-sm"
                  : "border border-line bg-surface text-ink-secondary hover:bg-surface-hover hover:text-ink-primary"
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
            className="w-full rounded-xl border border-line bg-surface py-1.5 pl-8 pr-3 text-xs text-ink-primary placeholder:text-ink-muted focus:border-cyber-cyanSolid focus:outline-none"
          />
        </div>
      </div>

      {/* Split View */}
      <div className="grid gap-0 lg:grid-cols-[0.9fr_1.2fr]">
        {/* Left List */}
        <div className="max-h-[580px] divide-y divide-line-subtle overflow-y-auto border-b border-line-subtle bg-surface-inset lg:border-b-0 lg:border-r">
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
                  onClick={() => {
                    setSelectedId(item.id);
                    setHoveredLink(false);
                  }}
                  className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition ${
                    isActive
                      ? "border-l-[3px] border-l-cyber-cyan bg-surface-hover"
                      : "hover:bg-surface-hover/60"
                  }`}
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line-subtle bg-surface">
                    {channelIcon(item.category)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-extrabold text-ink-primary">
                        {item.subject}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-ink-muted">
                        {item.time}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-ink-secondary">
                      {item.sender} · {item.senderMeta}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-cyber-cyanSoft px-2 py-0.5 text-[10px] font-bold text-cyber-cyan">
                        {item.channelLabel}
                      </span>
                      <span className="rounded-md bg-cyber-purpleSoft px-2 py-0.5 text-[10px] font-bold text-cyber-purple">
                        {item.difficulty}
                      </span>
                      {chosen && (
                        <span
                          className={`text-[10px] font-extrabold ${
                            ok ? "text-status-safe" : "text-status-danger"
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

        {/* Right Mail/Message Inspector */}
        <div className="bg-surface p-5 sm:p-6">
          <div className="rounded-2xl border border-line bg-surface-inset p-5">
            {/* Clickable Header Hotspot (From / Reply-To / SPF / DKIM) */}
            <div className="space-y-2 border-b border-line-subtle pb-4 font-mono text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => toggleHotspot("sender")}
                  className={`inline-flex flex-wrap items-center gap-1.5 rounded-lg border px-2.5 py-1 text-left transition ${
                    activeFlags.includes("sender")
                      ? "border-status-danger bg-status-dangerBg text-status-danger"
                      : "border-line-subtle bg-surface text-ink-primary hover:border-line-strong"
                  }`}
                >
                  <Flag className="h-3 w-3 shrink-0" />
                  <span className="text-ink-muted">From:</span>
                  <span className="font-bold">{active.sender}</span>
                  <span className="text-status-warn">&lt;{active.senderMeta}&gt;</span>
                </button>

                {active.spf !== "NONE" && (
                  <button
                    type="button"
                    onClick={() => toggleHotspot("auth")}
                    className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                      activeFlags.includes("auth")
                        ? "border-status-danger bg-status-dangerBg text-status-danger"
                        : active.spf === "FAIL"
                        ? "border-status-danger/40 bg-status-dangerBg text-status-danger"
                        : "border-status-safe/40 bg-status-safeBg text-status-safe"
                    }`}
                  >
                    SPF: {active.spf} · DKIM: {active.dkim}
                  </button>
                )}
              </div>

              {active.replyTo && (
                <p className="text-[11px] text-ink-secondary">
                  <span className="text-ink-muted">Reply-To: </span>
                  <span
                    className={
                      active.replyTo !== active.senderMeta
                        ? "font-bold text-status-danger"
                        : "text-ink-secondary"
                    }
                  >
                    {active.replyTo}
                  </span>
                </p>
              )}

              <h3 className="pt-1 font-sans text-base font-extrabold text-ink-primary">
                {active.subject}
              </h3>
            </div>

            {/* Sanitized Structured Body Segments (ZERO dangerouslySetInnerHTML) */}
            <div className="mt-4 space-y-3 rounded-xl border border-line-subtle bg-surface p-4 text-sm leading-6 text-ink-secondary">
              {active.bodySegments.map((seg, i) => (
                <p
                  key={i}
                  onClick={() => toggleHotspot("urgency")}
                  className={`cursor-pointer rounded-lg px-2 py-1 transition ${
                    i === 1 && activeFlags.includes("urgency")
                      ? "bg-status-warnBg text-ink-primary ring-1 ring-status-warn"
                      : "hover:bg-surface-hover"
                  }`}
                  title="Shubhali bosim/shoshiltirish bo‘lsa bosib belgilang"
                >
                  {seg}
                </p>
              ))}

              {active.linkPreview && (
                <div className="relative pt-1">
                  <a
                    href="#safe-preview"
                    onClick={(e) => {
                      e.preventDefault();
                      toggleHotspot("link");
                    }}
                    onMouseEnter={() => setHoveredLink(true)}
                    onMouseLeave={() => setHoveredLink(false)}
                    onFocus={() => setHoveredLink(true)}
                    onBlur={() => setHoveredLink(false)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                      activeFlags.includes("link")
                        ? "border-status-danger bg-status-dangerBg text-status-danger"
                        : "border-cyber-cyan/40 bg-cyber-cyanSoft text-cyber-cyan hover:opacity-90"
                    }`}
                  >
                    <Flag className="h-3.5 w-3.5" />
                    {active.linkText || active.linkPreview}
                  </a>

                  {(hoveredLink || activeFlags.includes("link")) && (
                    <div className="mt-2 rounded-lg border border-status-warn/40 bg-status-warnBg px-3 py-2 font-mono text-[11px] text-status-warn">
                      Haqiqiy manzil (hover preview):{" "}
                      <span className="break-all font-bold">{active.linkPreview}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Active Red-Flag Counter */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted">
              <span>
                Belgilangan xavf nuqtalari:{" "}
                <strong className="font-mono text-ink-primary">{activeFlags.length}</strong>
              </span>
              <button
                type="button"
                onClick={() => setShowHints((v) => !v)}
                className="inline-flex items-center gap-1.5 font-semibold text-cyber-cyan hover:underline"
              >
                {showHints ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showHints ? "Maslahatni yashirish" : "Maslahatni ko‘rsatish"}
              </button>
            </div>

            {showHints && (
              <div className="mt-3 rounded-xl border border-line-subtle bg-surface-elevated p-3.5">
                <ul className="space-y-1.5 text-xs text-ink-secondary">
                  {active.hints.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-status-warn" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Verdict Controls */}
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => choose("safe")}
                aria-label="Xabarni xavfsiz deb belgilash"
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-extrabold transition ${
                  userChoice === "safe"
                    ? "border-status-safe bg-status-safe text-white"
                    : "border-status-safe/40 bg-status-safeBg text-status-safe hover:opacity-90"
                }`}
              >
                <ShieldCheck className="h-4 w-4" /> OK (Xavfsiz)
              </button>

              <button
                type="button"
                onClick={() => choose("scam")}
                aria-label="Xabarni firibgarlik deb belgilash"
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-extrabold transition ${
                  userChoice === "scam"
                    ? "border-status-danger bg-status-danger text-white"
                    : "border-status-danger/40 bg-status-dangerBg text-status-danger hover:opacity-90"
                }`}
              >
                <ShieldAlert className="h-4 w-4" /> Not OK (Firibgarlik)
              </button>
            </div>

            {/* Instant Feedback */}
            {userChoice && (
              <div
                aria-live="polite"
                className={`mt-4 animate-fade-in-up rounded-xl border p-4 text-xs leading-6 ${
                  isCorrect
                    ? "border-status-safe/40 bg-status-safeBg text-ink-primary"
                    : "border-status-danger/40 bg-status-dangerBg text-ink-primary"
                }`}
              >
                <div className="flex items-center gap-2 font-extrabold">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-status-safe" />
                      <span className="text-status-safe">To‘g‘ri topdingiz! (+100 pts)</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-status-danger" />
                      <span className="text-status-danger">Ehtiyot bo‘ling — noto‘g‘ri javob.</span>
                    </>
                  )}
                </div>
                <p className="mt-1.5 text-ink-secondary">{active.explanation}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
