import Link from "next/link";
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

const features = [
  {
    icon: MailWarning,
    title: "Phishing laboratoriyasi",
    text: "Email, SMS va messenjer xabarlaridagi shubhali belgilarni xavfsiz muhitda aniqlang.",
    href: "/simulator",
    tag: "INTERACTIVE",
  },
  {
    icon: BrainCircuit,
    title: "Bilim akademiyasi",
    text: "Kichik nazariy darslar, amaliy qo‘llanmalar va mavzular bo‘yicha yo‘nalishlar.",
    href: "/academy",
    tag: "LEARN",
  },
  {
    icon: Radar,
    title: "Tahdidlar xaritasi",
    text: "O‘zbekistonda uchraydigan dolzarb hujum turlari va ulardan himoyalanish usullari.",
    href: "/threats",
    tag: "EXPLORE",
  },
  {
    icon: Activity,
    title: "Rivojlanish monitoringi",
    text: "Tashkilot kampaniyalari, shaxsiy natijalar va QR-kodli sertifikatlarni kuzating.",
    href: "/analytics",
    tag: "TRACK",
  },
];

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
  { n: "01", t: "O‘rganing", d: "Qisqa va tushunarli darslar" },
  { n: "02", t: "Mashq qiling", d: "Xavfsiz interaktiv simulyatsiya" },
  { n: "03", t: "Tahlil qiling", d: "Xavf belgilarini darhol toping" },
  { n: "04", t: "Himoyalaning", d: "QR sertifikat va barqaror odatlar" },
];

export default function LandingPage() {
  return (
    <MarketingShell>
      {/* Hero Section — Clean Semantic Light/Dark with Live Interactive Phishing Check */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-surface-2/60 via-canvas to-canvas dark:from-storm-900/70 dark:via-storm-950 dark:to-storm-950">
        <div className="cyber-grid pointer-events-none absolute inset-0 opacity-65 dark:opacity-35" />
        <div className="pointer-events-none absolute -right-28 top-12 h-[480px] w-[480px] rounded-full border border-sky-500/15 dark:border-cyan-400/10" />
        <div className="pointer-events-none absolute -right-10 top-28 h-[340px] w-[340px] rounded-full border border-indigo-500/15 dark:border-storm-500/15" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[1.02fr_.98fr] lg:px-8">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[.15em] text-sky-800 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-300" />
              Raqamli xavfsizlik bilimdan boshlanadi
            </div>

            <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.06] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[64px]">
              Kiberxavflarni{" "}
              <span className="bg-gradient-to-r from-sky-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent dark:from-cyan-200 dark:via-sky-400 dark:to-indigo-300">
                oldindan
              </span>{" "}
              aniqlang.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-ink-muted sm:text-lg">
              Xodimlar va jamoalar uchun amaliy kiberxavfsizlik platformasi. Real hayotga yaqin
              phishing, SMS va Telegram vaziyatlarida mashq qiling, xavf belgilarini taning.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/simulator"
                className="group inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-sky-700 dark:bg-cyan-300 dark:text-storm-950 dark:shadow-[0_0_28px_rgba(34,211,238,0.22)] dark:hover:bg-cyan-200"
              >
                Bepul sinash
                <Play className="h-4 w-4 fill-current" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3.5 text-sm font-bold text-ink transition hover:border-sky-500/50 hover:bg-surface-2/60 dark:border-storm-700 dark:bg-storm-900/80 dark:text-storm-100 dark:hover:border-cyan-400/45 dark:hover:bg-storm-800"
              >
                Kabinetga kirish
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line/80 pt-6 text-xs font-medium text-ink-muted dark:border-storm-700/50">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                Xavfsiz simulyatsiya
              </span>
              <span className="inline-flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-sky-600 dark:text-cyan-300" />
                O‘zbek tilida
              </span>
              <span className="inline-flex items-center gap-2">
                <Zap className="h-4 w-4 text-amber-600 dark:text-amber-300" />
                Darhol amaliy tahlil
              </span>
            </div>
          </div>

          {/* Interactive First-Screen Phishing Challenge (replaces static iPhone-style box) */}
          <HeroPhishingChallenge />
        </div>
      </section>

      {/* 4-Step Learning Loop Strip */}
      <section className="border-y border-line/70 bg-surface dark:border-storm-700/45 dark:bg-storm-900/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {steps.map((x) => (
            <div key={x.n} className="flex gap-3">
              <span className="font-mono text-sm font-bold text-sky-600 dark:text-cyan-300">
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

      {/* Platform Capabilities */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.22em] text-sky-700 dark:text-cyan-300">
              Platforma imkoniyatlari
            </p>
            <h2 className="mt-2.5 text-3xl font-black tracking-tight text-ink sm:text-4xl">
              Bitta platforma. Ko‘p imkoniyat.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-ink-muted">
              Kiberxavfsizlikni faqat o‘qib emas, real vaziyatlarni tahlil qilish orqali o‘rganing.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 transition hover:text-sky-900 dark:text-cyan-300 dark:hover:text-cyan-100"
          >
            Platforma haqida <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className="group rounded-2xl border border-line/80 bg-surface p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-500/45 hover:shadow-md dark:border-storm-700/60 dark:bg-storm-900/80 dark:hover:border-cyan-400/45"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-700 dark:border-cyan-400/25 dark:bg-storm-800 dark:text-cyan-300">
                  <f.icon className="h-5 w-5" />
                </span>
                <span className="text-[10px] font-bold tracking-[.14em] text-ink-muted">
                  {f.tag}
                </span>
              </div>
              <h3 className="mt-5 text-base font-extrabold text-ink">{f.title}</h3>
              <p className="mt-2 min-h-[56px] text-xs leading-5 text-ink-muted">{f.text}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-cyan-300">
                Bo‘limni ochish
                <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Learning Tracks */}
      <section className="border-y border-line/70 bg-surface-2/40 py-20 dark:border-storm-700/45 dark:bg-storm-900/45">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[.22em] text-sky-700 dark:text-cyan-300">
              O‘quv yo‘nalishlari
            </p>
            <h2 className="mt-2.5 text-3xl font-black text-ink sm:text-4xl">
              Qaysi xavfdan boshlaymiz?
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink-muted">
              Kundalik ish va shaxsiy hayotda uchraydigan asosiy tahdidlarni bosqichma-bosqich
              o‘rganing.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {tracks.map((t) => (
              <Link
                key={t.name}
                href="/academy"
                className="group flex gap-4 rounded-2xl border border-line/80 bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-500/45 dark:border-storm-700/60 dark:bg-storm-900/85 dark:hover:border-cyan-400/45"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-storm-800 dark:text-cyan-300">
                  <t.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-extrabold text-ink">{t.name}</h3>
                    <span className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[10px] font-bold text-sky-800 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-200">
                      {t.level}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-5 text-ink-muted">{t.desc}</p>
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                    Taxminiy vaqt: {t.time}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition group-hover:text-sky-600 dark:group-hover:text-cyan-300" />
              </Link>
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/academy"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-xs font-bold text-ink transition hover:border-sky-500/45 dark:border-storm-700 dark:bg-storm-900 dark:text-storm-100 dark:hover:border-cyan-400/45"
            >
              Barcha yo‘nalishlar <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Full Interactive Inbox Simulator Preview */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.22em] text-sky-700 dark:text-cyan-300">
              Detect Scam Lab
            </p>
            <h2 className="mt-2.5 text-3xl font-black text-ink sm:text-4xl">
              To‘liq pochta qutisi simulyatori.
            </h2>
            <p className="mt-3 text-sm text-ink-muted">
              Quyidagi demo haqiqiy xabar emas — barcha havolalar zararsiz o‘quv namunalari.
            </p>
          </div>
          <Link
            href="/simulator"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:underline dark:text-cyan-300"
          >
            Alohida sahifada ochish <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <SimulatorDemo />
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-sky-200 bg-gradient-to-br from-sky-50 via-surface to-indigo-50 p-7 shadow-sm sm:p-10 lg:p-14 dark:border-storm-700/70 dark:from-storm-800/75 dark:via-storm-900 dark:to-storm-950">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.22em] text-sky-700 dark:text-cyan-300">
                Keyingi qadam
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-black text-ink sm:text-4xl">
                Xavfsizlik — bir martalik dars emas, kundalik odat.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-ink-muted">
                Bepul demo mashqni sinab ko‘ring yoki tashkilotingiz tomonidan berilgan hisob
                orqali shaxsiy kabinetga kiring.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <Link
                href="/simulator"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-sky-700 dark:bg-cyan-300 dark:text-storm-950 dark:hover:bg-cyan-200"
              >
                Bepul sinash <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-surface-2/60 dark:border-storm-700 dark:bg-storm-900 dark:text-storm-100 dark:hover:bg-storm-800"
              >
                Kabinetga kirish
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
