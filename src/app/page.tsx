import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  ChevronRight,
  Fingerprint,
  Globe2,
  MailWarning,
  Play,
  Radar,
  ShieldCheck,
  Smartphone,
  Users,
  Zap,
} from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { HeroPhishingChallenge } from "@/components/HeroPhishingChallenge";
import { SimulatorDemo } from "@/components/SimulatorDemo";

const CyberShield3D = dynamic(
  () => import("@/components/CyberShield3D").then((m) => m.CyberShield3D),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="h-[230px] w-full animate-pulse rounded-3xl border border-line bg-surface-elevated"
      />
    ),
  }
);

const tracks = [
  {
    icon: MailWarning,
    name: "Email phishing",
    level: "Boshlang‘ich",
    time: "10–15 daqiqa",
    desc: "Soxta jo‘natuvchi, Reply-To farqi, havola va fayllarni farqlash.",
  },
  {
    icon: Smartphone,
    name: "SMS va messenjer firibgarligi",
    level: "Boshlang‘ich",
    time: "8–12 daqiqa",
    desc: "Smishing, soxta Telegram botlar va zararli .apk fayllarni aniqlash.",
  },
  {
    icon: Fingerprint,
    name: "Parol va hisob xavfsizligi",
    level: "O‘rta",
    time: "12–18 daqiqa",
    desc: "Kuchli parol gigiyenasi, MFA va korporativ hisobni himoyalash.",
  },
  {
    icon: Users,
    name: "Social engineering (BEC)",
    level: "O‘rta",
    time: "15–20 daqiqa",
    desc: "Rahbar nomidan shoshiltirish va psixologik manipulyatsiya usullari.",
  },
];

const steps = [
  { n: "01", t: "O‘rganing", d: "Akademiyada qisqa nazariy darslar" },
  { n: "02", t: "Mustahkamlang", d: "Mashg‘ulotlarda tezkor testlar" },
  { n: "03", t: "Sinab ko‘ring", d: "Inbox Simulator’da real tahlil" },
  { n: "04", t: "Tasdiqlang", d: "QR-kodli rasmiy sertifikat oling" },
];

export default function LandingPage() {
  return (
    <MarketingShell>
      {/* Futuristic Cyber Lab Hero — Dynamic 3D Shield + Instant Interactive Phishing Check */}
      <section className="relative isolate overflow-hidden bg-canvas">
        <div className="cyber-grid pointer-events-none absolute inset-0 opacity-65 dark:opacity-35" />
        <div className="pointer-events-none absolute -right-24 top-10 h-[440px] w-[440px] rounded-full bg-cyber-cyanSoft blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-cyber-purpleSoft blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:grid-cols-[1.02fr_.98fr] lg:items-center lg:px-8">
          <div className="space-y-6 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-cyber-cyanSoft px-3.5 py-2 text-[11px] font-bold uppercase tracking-[.15em] text-cyber-cyan">
              <span className="h-2 w-2 animate-pulse rounded-full bg-status-safe" />
              CyberAware UZ · Futuristic Cyber Lab
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.05] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[62px]">
              Kiberxavflarni{" "}
              <span className="bg-gradient-to-r from-cyber-blue via-cyber-cyan to-cyber-purple bg-clip-text text-transparent">
                oldindan
              </span>{" "}
              aniqlang.
            </h1>

            <p className="max-w-xl text-base leading-7 text-ink-secondary sm:text-lg">
              Xodimlar va jamoalar uchun amaliy kiberxavfsizlik platformasi. Real hayotga yaqin
              Email, SMS va Telegram vaziyatlarida mashq qiling, xavf belgilarini taning.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/simulator" className="cyber-btn-primary">
                Bepul sinash
                <Play className="h-4 w-4 fill-current" />
              </Link>
              <Link href="/login" className="cyber-btn-secondary">
                Kabinetga kirish
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line-subtle pt-5 text-xs font-semibold text-ink-muted">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-status-safe" />
                Xavfsiz simulyatsiya
              </span>
              <span className="inline-flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-cyber-cyan" />
                O‘zbek tilida
              </span>
              <span className="inline-flex items-center gap-2">
                <Zap className="h-4 w-4 text-cyber-purple" />
                Darhol amaliy tahlil
              </span>
            </div>
          </div>

          {/* Right Column: Dynamic 3D Geodesic Shield + Live 1-Click Phishing Scanner */}
          <div className="space-y-4">
            <CyberShield3D />
            <HeroPhishingChallenge />
          </div>
        </div>
      </section>

      {/* 4-Step Learning Loop Strip */}
      <section className="border-y border-line-subtle bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {steps.map((x) => (
            <div key={x.n} className="flex gap-3">
              <span className="font-mono text-sm font-black tabular-nums text-cyber-cyan">
                {x.n}
              </span>
              <div>
                <p className="text-sm font-extrabold text-ink">{x.t}</p>
                <p className="mt-1 text-xs text-ink-muted">{x.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Asymmetric Bento Capabilities Grid */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[.22em] text-cyber-cyan">
              Platforma ekotizimi
            </p>
            <h2 className="mt-2.5 text-3xl font-black tracking-tight text-ink sm:text-4xl">
              Nazariya, mashq va real simulyatsiya — bitta tizimda.
            </h2>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-cyber-cyan transition hover:underline"
          >
            Platforma haqida <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-12">
          {/* Featured Large Bento Card */}
          <Link
            href="/simulator"
            className="cyber-card group relative overflow-hidden p-7 lg:col-span-7"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyber-blue text-white shadow-sm">
                <MailWarning className="h-6 w-6" />
              </span>
              <span className="rounded-full border border-line bg-cyber-cyanSoft px-3 py-1 font-mono text-[10px] font-extrabold tracking-widest text-cyber-cyan">
                INTERACTIVE LAB
              </span>
            </div>
            <h3 className="mt-6 text-2xl font-black text-ink">Phishing laboratoriyasi (Inbox)</h3>
            <p className="mt-2.5 max-w-lg text-sm leading-6 text-ink-secondary">
              Haqiqiy Email, SMS va Telegram firibgarlik xabarlarini xavfsiz muhitda tekshiring,
              SPF/DKIM va yashirin havolalarni fosh qiling va darhol tahlil oling.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-xs font-extrabold text-cyber-cyan">
              Laboratoriyani ochish
              <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </Link>

          {/* Right Stacked Bento Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <Link href="/academy" className="cyber-card group p-6">
              <div className="flex items-center justify-between">
                <span className="neon-icon-box">
                  <BrainCircuit className="h-5 w-5" />
                </span>
                <span className="font-mono text-[10px] font-bold tracking-[.14em] text-ink-muted">
                  ACADEMY
                </span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-ink">Bilim akademiyasi</h3>
              <p className="mt-1.5 text-xs leading-5 text-ink-secondary">
                6 ta asosiy kiberxavfsizlik yo‘nalishi bo‘yicha bosqichma-bosqich nazariy katalog.
              </p>
            </Link>

            <div className="grid grid-cols-2 gap-4">
              <Link href="/threats" className="cyber-card group p-5">
                <Radar className="h-5 w-5 text-cyber-purple" />
                <h3 className="mt-3 text-sm font-extrabold text-ink">Tahdidlar</h3>
                <p className="mt-1 text-[11px] leading-5 text-ink-muted">
                  Dolzarb hujum turlari xaritasi
                </p>
              </Link>
              <Link href="/analytics" className="cyber-card group p-5">
                <Activity className="h-5 w-5 text-cyber-cyan" />
                <h3 className="mt-3 text-sm font-extrabold text-ink">Natijalar</h3>
                <p className="mt-1 text-[11px] leading-5 text-ink-muted">
                  Statistika va QR sertifikatlar
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Tracks */}
      <section className="border-y border-line-subtle bg-surface-elevated py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[.22em] text-cyber-cyan">
                O‘quv yo‘nalishlari
              </p>
              <h2 className="mt-2.5 text-3xl font-black text-ink sm:text-4xl">
                Qaysi xavfdan boshlaymiz?
              </h2>
            </div>
            <Link href="/academy" className="cyber-btn-secondary !min-h-[40px] !px-4 !py-2 text-xs">
              Barcha kurslar <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {tracks.map((t) => (
              <Link key={t.name} href="/training" className="cyber-card group flex gap-4 p-5">
                <span className="neon-icon-box h-12 w-12">
                  <t.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-extrabold text-ink">{t.name}</h3>
                    <span className="rounded-full border border-line bg-cyber-cyanSoft px-2.5 py-0.5 text-[10px] font-bold text-cyber-cyan">
                      {t.level}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-5 text-ink-secondary">{t.desc}</p>
                  <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                    Taxminiy vaqt: {t.time}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition group-hover:text-cyber-cyan" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Full Interactive Inbox Simulator Preview */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[.22em] text-cyber-cyan">
              Detect Scam Lab
            </p>
            <h2 className="mt-2.5 text-3xl font-black text-ink sm:text-4xl">
              To‘liq pochta qutisi simulyatori.
            </h2>
            <p className="mt-2.5 text-sm text-ink-secondary">
              Quyidagi demo haqiqiy xabar emas — barcha havolalar zararsiz o‘quv namunalari.
            </p>
          </div>
          <Link
            href="/simulator"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-cyber-cyan hover:underline"
          >
            Alohida sahifada ochish <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <SimulatorDemo />
      </section>

      {/* Final Executive CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-line bg-surface p-7 shadow-sm sm:p-10 lg:p-14">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[.22em] text-cyber-cyan">
                Keyingi qadam
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-black text-ink sm:text-4xl">
                Xavfsizlik — bir martalik dars emas, kundalik odat.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-ink-secondary">
                Bepul demo mashqni sinab ko‘ring yoki tashkilotingiz tomonidan berilgan hisob
                orqali shaxsiy kabinetga kiring.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <Link href="/simulator" className="cyber-btn-primary">
                Bepul sinash <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/login" className="cyber-btn-secondary">
                Kabinetga kirish
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
