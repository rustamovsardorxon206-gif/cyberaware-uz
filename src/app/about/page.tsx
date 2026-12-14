import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Eye,
  GraduationCap,
  Landmark,
  Lock,
  QrCode,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";
import { AnimatedContactSection } from "@/components/AnimatedContactSection";

const focusAreas = [
  "Phishing & Smishing himoyasi",
  "Ijtimoiy muhandislik (BEC)",
  "Soxta to‘lov havolalari (Click/Payme)",
  "Parol gigiyenasi va 2FA",
  "Shaffof kamera proktoringi",
  "QR-kodli sertifikatlashtirish",
  "Korporativ tahlil va hisobot",
  "Ko‘p tilli AI yordamchi",
];

const goals = [
  {
    icon: Target,
    title: "Inson omili xavfini kamaytirish",
    desc: "Kiberhujumlarning aksariyati xodimlarning bitta ehtiyotsiz harakatidan boshlanadi. Maqsadimiz — har bir xodimda barqaror kiber-refleks shakllantirish.",
  },
  {
    icon: ShieldCheck,
    title: "Mahalliy tahdidlarga mos amaliyot",
    desc: "Ssenariylar O‘zbekistonda ko‘p uchraydigan soxta SMS, Telegram-firibgarlik, soxta soliq/bank xatlari va rahbar nomidan so‘rovlar asosida tuzilgan.",
  },
  {
    icon: Lock,
    title: "Shaffof va ishonchli baholash",
    desc: "Proktoring nazorati, oyna almashtirish cheklovi va serverda himoyalangan kalitlar orqali haqiqiy bilim darajasi xolis aniqlanadi.",
  },
  {
    icon: QrCode,
    title: "Tekshiriladigan QR-sertifikat",
    desc: "Kamida 70% natija ko‘rsatgan xodimlarga istalgan vaqtda tashqi tizim orqali haqiqiyligini tasdiqlash mumkin bo‘lgan unikal QR-sertifikat beriladi.",
  },
];

const audiences = [
  {
    icon: Landmark,
    title: "Davlat va moliya tashkilotlari",
    desc: "Xodimlarning maxfiy hujjatlar va moliyaviy operatsiyalar bilan ishlashda xavfsizlik intizomini oshirish.",
  },
  {
    icon: Building2,
    title: "Xususiy kompaniyalar va IT jamoalar",
    desc: "Bo‘limlar kesimida phishing simulyatsiyalari o‘tkazish, zaif nuqtalarni aniqlash va muntazam o‘qitish.",
  },
  {
    icon: GraduationCap,
    title: "Universitetlar va ta’lim markazlari",
    desc: "Talabalar hamda o‘qituvchilarni raqamli gigiyena va zamonaviy kiber-tahdidlardan himoyalanishga tayyorlash.",
  },
];

const pillars = [
  {
    icon: Eye,
    title: "Amaliy va tushunarli ta’lim",
    desc: "Quruq nazariya o‘rniga real hayotiy vaziyatlarni xavfsiz muhitda sinab ko‘rish va har bir xatoning sababini darhol tushuntirish.",
  },
  {
    icon: Award,
    title: "O‘lchanadigan natija",
    desc: "Har bir kampaniya yakunida tashkilot rahbariyati uchun aniq statistika, zaif mavzular xaritasi va sertifikatlar reyestri.",
  },
  {
    icon: Users,
    title: "Jamoaviy xavfsizlik madaniyati",
    desc: "Kiberxavfsizlikni faqat IT bo‘limining emas, butun tashkilot jamoasining kundalik odatiga aylantirish.",
  },
];

export default function AboutPage() {
  return (
    <MarketingShell>
      <PageIntro
        eyebrow="BIZ HAQIMIZDA · CYBERAWARE UZ"
        title={
          <>
            Tashkilotlar <span className="text-cyan-300">kiberxavfsizligini</span> amaliy bilim bilan mustahkamlaymiz
          </>
        }
        description="CyberAware UZ — O‘zbekistondagi davlat va xususiy tashkilotlar xodimlarini zamonaviy kiberhujumlardan himoyalanishga o‘rgatuvchi, proktoringli baholash va QR-sertifikatlashtirishga ega ta’lim platformasi."
      />

      <section className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {/* Organization Mission Hero Card */}
        <div className="relative overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-[#0B1D36] via-[#081527] to-[#050C1A] p-6 sm:p-10">
          <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl animate-pulse" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="relative flex h-28 w-28 overflow-hidden rounded-3xl border border-cyan-300/40 bg-[#050D1B] shadow-[0_0_45px_rgba(34,211,238,.25)] transition duration-500 hover:scale-105">
                <img src="/logo.jpg" alt="CyberAware UZ" className="h-full w-full object-cover" />
              </div>

              <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-bold text-emerald-200">
                ● CyberAware UZ · Security Awareness Platform
              </span>
              <h2 className="mt-3 text-2xl font-black text-white">CyberAware UZ</h2>
              <p className="mt-1 text-xs font-medium text-slate-400">
                O‘rganing · Aniqlang · Himoyalaning
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2.5 lg:justify-start">
                <Link
                  href="/simulator"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-300 px-4 py-2 text-xs font-bold text-[#04101E] transition hover:bg-cyan-200"
                >
                  Simulyatorni sinash <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/organizations"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-cyan-300/40"
                >
                  Tashkilotlar uchun
                </Link>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-300">
                  BIZNING MISSIYAMIZ
                </p>
                <p className="mt-2.5 text-sm leading-7 text-slate-200">
                  Bugungi kunda texnik himoya vositalari qanchalik kuchli bo‘lmasin, eng nozik
                  nuqta — inson omili bo‘lib qolmoqda. <strong>CyberAware UZ</strong> tashkilotlarga
                  xodimlarini phishing, ijtimoiy muhandislik va zararli havolalarni oldindan
                  aniqlashga tizimli ravishda o‘rgatish, bilimini shaffof imtihon orqali tekshirish
                  va natijani QR-sertifikat bilan tasdiqlash imkonini beradi.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {focusAreas.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-cyan-300/20 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Goals Section */}
        <div>
          <div className="mb-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-300">
              ASOSIY MAQSADLARIMIZ
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-white">
              Platforma qanday muammolarni hal qiladi?
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {goals.map((g) => {
              const Icon = g.icon;
              return (
                <div
                  key={g.title}
                  className="rounded-2xl border border-white/10 bg-[#081527]/80 p-6 transition hover:border-cyan-300/35"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">{g.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{g.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Audiences Section */}
        <div>
          <div className="mb-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-300">
              KIMLAR UCHUN YARATILGAN
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-white">
              Har bir tashkilot uchun moslashuvchan yechim
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {audiences.map((a) => {
              const Icon = a.icon;
              return (
                <div
                  key={a.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <Icon className="h-6 w-6 text-cyan-300" />
                  <h3 className="mt-4 text-base font-bold text-white">{a.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{a.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Principles Section */}
        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl border border-cyan-300/15 bg-[#061020] p-6"
              >
                <Icon className="h-5 w-5 text-cyan-300" />
                <h3 className="mt-3 text-sm font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-xs leading-6 text-slate-400">{p.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Direct Contact Section */}
        <AnimatedContactSection />
      </section>
    </MarketingShell>
  );
}
