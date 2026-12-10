"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronDown, HelpCircle, Search, ShieldCheck } from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";

const HELP_ITEMS = [
  {
    q: "CyberAware UZ platformasidan qanday foydalanish mumkin?",
    a: "Ochiq bo‘limlarda (/academy, /training, /simulator, /threats) ro‘yxatdan o‘tmasdan ham mashq qilishingiz mumkin. Tashkilotingiz testlaridan o‘tib sertifikat olish uchun taklif havolasi orqali ro‘yxatdan o‘ting va Shaxsiy kabinetga kiring.",
  },
  {
    q: "Sertifikat haqiqiyligini qanday tekshiraman?",
    a: "Sertifikatdagi QR-kodni skanerlang yoki Sertifikatlar sahifasiga (/certificates) kirib sertifikat kodini kiriting. Tizim egasi, tashkilot, ball va sanani darhol ko‘rsatadi.",
  },
  {
    q: "Phishing simulyatoridagi havolalar xavflimi?",
    a: "Yo‘q. Simulyator (/simulator) to‘liq izolyatsiya qilingan o‘quv muhitida ishlaydi — hech qanday tashqi saytga o‘tilmaydi va shaxsiy ma’lumotlar yig‘ilmaydi.",
  },
  {
    q: "Test paytida internet uzilib qolsa yoki sahifa yopilsa nima bo‘ladi?",
    a: "Shaxsiy kabinetdagi rasmiy test urinishlaringiz serverda saqlanadi. Xavfsizlik qoidalariga muvofiq proctoring nazorati ishlagani uchun testni bir o‘tirishda yakunlash tavsiya etiladi.",
  },
  {
    q: "Parolimni unutib qo‘ysam qanday tiklayman?",
    a: "Kirish sahifasida (/login) ‘Parolni unutdingizmi?’ tugmasini bosing — emailingizga bir martalik tasdiqlash kodi (OTP) yuboriladi.",
  },
  {
    q: "Shaxsiy ma’lumotlar va xavfsizlik siyosati qanday?",
    a: "Platforma ortiqcha shaxsiy hujjat ma’lumotlarini (pasport yoki JSHSHIR) talab qilmaydi. Barcha parollar xeshlangan holda saqlanadi.",
  },
];

export default function HelpPage() {
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HELP_ITEMS;
    return HELP_ITEMS.filter(
      (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <MarketingShell>
      <PageIntro
        eyebrow="HELP CENTER / 08"
        title={
          <>
            Yordam va <span className="text-cyan-300">savol-javoblar</span>
          </>
        }
        description="Platformadan foydalanish yo‘riqnomasi, xavfsizlik siyosati va ko‘p beriladigan savollarga tezkor javoblar."
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Savolingizni yozing (masalan: sertifikat, parol, simulyator)..."
            className="w-full rounded-2xl border border-cyan-300/20 bg-[#09172A] py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/50 focus:outline-none"
          />
        </div>

        <div className="mt-6 space-y-3">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#09172A] p-6 text-center text-sm text-slate-400">
              So‘rovingiz bo‘yicha savol topilmadi.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#09172A]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="flex items-center gap-3 text-sm font-bold text-white">
                      <HelpCircle className="h-4 w-4 shrink-0 text-cyan-300" />
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? "rotate-180 text-cyan-300" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/5 px-5 py-4 text-sm leading-6 text-slate-300">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link
            href="/guides"
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#09172A] p-5 hover:border-cyan-300/30"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="h-5 w-5 text-cyan-300" />
              <div>
                <p className="text-sm font-bold text-white">Amaliy qo‘llanmalar</p>
                <p className="text-xs text-slate-400">2FA, parol va xavfsiz pochta</p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>

          <Link
            href="/contact"
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#09172A] p-5 hover:border-cyan-300/30"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-300" />
              <div>
                <p className="text-sm font-bold text-white">Aloqa sahifasi</p>
                <p className="text-xs text-slate-400">Qo‘shimcha savollar uchun</p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
