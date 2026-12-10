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
    question: "Noma’lum xatda ‘Hisobingiz bloklandi, darhol kirib tasdiqlang’ deyilsa nima qilasiz?",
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

  return (
    <MarketingShell>
      <PageIntro
        eyebrow="TRAINING / 02"
        title={
          <>
            Amaliy <span className="text-cyan-300">mashg‘ulotlar</span> markazi
          </>
        }
        description="Phishing, Email Security, Telegram Scams, SMS Fraud, Password Security va Social Engineering yo‘nalishlari bo‘yicha qisqa va aniq mashqlar."
      />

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
                  className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? "border-cyan-300/40 bg-cyan-400/10 shadow-[0_0_30px_rgba(34,211,238,.1)]"
                      : "border-white/10 bg-[#09172A] hover:border-cyan-300/20"
                  }`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                    <MIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                        {m.tag} · {m.duration}
                      </span>
                      {passed && (
                        <span className="text-[10px] font-bold text-emerald-300">
                          ✓ Bajarildi
                        </span>
                      )}
                    </div>
                    <h2 className="mt-1 text-sm font-bold text-white">{m.title}</h2>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl border border-cyan-300/20 bg-[#09172A] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-300">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  {active.tag} · {active.duration}
                </span>
                <h2 className="text-xl font-extrabold text-white">{active.title}</h2>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-300">{active.summary}</p>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#050D1B] p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Asosiy himoya qoidalari
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
                {active.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[.02] p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Tezkor nazorat savoli
              </p>
              <p className="mt-2 text-sm font-semibold text-white">{active.question}</p>
              <div className="mt-3 space-y-2">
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
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-medium transition ${
                        isChosen
                          ? isCorrect
                            ? "border-emerald-300/50 bg-emerald-400/15 text-emerald-100"
                            : "border-rose-300/50 bg-rose-400/15 text-rose-100"
                          : "border-white/10 bg-[#050D1B] text-slate-300 hover:border-cyan-300/30"
                      }`}
                    >
                      <span>{opt}</span>
                      {isChosen && (
                        <span className="font-bold">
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
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
              >
                <ShieldAlert className="h-4 w-4 text-cyan-300" /> Simulyatorda sinash
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-2.5 text-xs font-bold text-[#04101E] hover:bg-cyan-200"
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
