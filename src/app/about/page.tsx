import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Code2,
  ExternalLink,
  Eye,
  GraduationCap,
  ShieldCheck,
  Target,
  Terminal,
  Trophy,
  Users,
} from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";
import { AnimatedContactSection } from "@/components/AnimatedContactSection";

const skills = [
  "Wireshark",
  "Kali Linux",
  "Burp Suite Community",
  "OSI / TCP-IP",
  "Firewall asoslari",
  "Python",
  "Next.js & TypeScript",
  "Tailwind CSS",
  "Bug Bounty (HackerOne)",
];

const highlights = [
  {
    icon: Trophy,
    title: "Oliygoh Kubogi — 2025",
    desc: "3-o‘rin sovrindori, amaliy texnik musobaqalar ishtirokchisi.",
  },
  {
    icon: Award,
    title: "13+ tasdiqlangan sertifikat",
    desc: "Cisco, CENTRI, Five Million AI Leaders va 7× Sololearn sertifikatlari.",
  },
  {
    icon: Terminal,
    title: "Sardor.Sec Portfolio",
    desc: "Full-Stack Developer & Cybersecurity amaliy loyihalari muallifi.",
  },
];

const principles = [
  {
    icon: Target,
    title: "Amaliy o‘rganish",
    desc: "Nazariy tushunchalarni real hayotga yaqin, lekin xavfsiz simulyatsiyalar bilan mustahkamlash.",
  },
  {
    icon: Eye,
    title: "Ongli qaror",
    desc: "Foydalanuvchiga xabarni shunchaki belgilash emas, nima uchun xavfli ekanini tushuntirish.",
  },
  {
    icon: Users,
    title: "Jamoaviy madaniyat",
    desc: "Kiberxavfsizlikni barcha xodimlar va talabalarning kundalik odatiga aylantirish.",
  },
];

export default function AboutPage() {
  return (
    <MarketingShell>
      <PageIntro
        eyebrow="MEN HAQIMDA · BIZ HAQIMIZDA"
        title={
          <>
            Rustamov <span className="text-cyan-300">Sardorxon</span> Odil o‘g‘li
          </>
        }
        description="Cyber University (Software Engineering, 2-kurs · SWE25-101B) talabasi, kiberxavfsizlik va dasturiy injiniring yo‘nalishida izlanuvchi ishlab chiquvchi — CyberAware UZ platformasi muallifi."
      />

      <section className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-[#0B1D36] via-[#081527] to-[#050C1A] p-6 sm:p-10">
          <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl animate-pulse" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-cyan-300/40 bg-[#050D1B] shadow-[0_0_45px_rgba(34,211,238,.25)] transition duration-500 hover:scale-105">
                <div className="pointer-events-none absolute inset-0 rounded-3xl border border-cyan-300/30 animate-ping opacity-20" />
                <span className="text-3xl font-black tracking-tight text-cyan-300">SR</span>
              </div>

              <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-bold text-emerald-200">
                ● Sardor.Sec · Software Engineering &amp; Cyber
              </span>
              <h2 className="mt-3 text-2xl font-black text-white">Sardorxon Rustamov</h2>
              <p className="mt-1 text-xs font-medium text-slate-400">
                Cyber University · Engineering Faculty · 2025–2028
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2.5 lg:justify-start">
                <a
                  href="https://github.com/rustamovsardorxon206-gif"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan-300/40"
                >
                  GitHub <ExternalLink className="h-3.5 w-3.5 text-cyan-300" />
                </a>
                <a
                  href="https://www.linkedin.com/in/sardorxon-rustamov-798327392/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan-300/40"
                >
                  LinkedIn <ExternalLink className="h-3.5 w-3.5 text-cyan-300" />
                </a>
                <a
                  href="https://sardor-cms.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-300 px-3.5 py-2 text-xs font-bold text-[#04101E] transition hover:-translate-y-0.5 hover:bg-cyan-200"
                >
                  Portfolio <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-cyan-300">
                Qisqacha tanishtiruv
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Men Rustamov Sardorxon — kiberxavfsizlik, kompyuter tarmoqlari, Bug Bounty
                (HackerOne: <span className="font-semibold text-cyan-200">manhattan__25624</span>)
                hamda zamonaviy veb-tizimlarni yaratishga ixtisoslashgan talabaman.{" "}
                <strong className="text-white">CyberAware UZ</strong> loyihasini tashkilotlar va
                foydalanuvchilar uchun phishing hamda ijtimoiy muhandislik hujumlariga qarshi
                amaliy tayyorgarlik platformasi sifatida ishlab chiqdim.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-cyan-300/20 bg-[#050D1B] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-300/50 hover:text-cyan-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/10 bg-[#050D1B]/80 p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30"
                    >
                      <Icon className="h-5 w-5 text-cyan-300" />
                      <h3 className="mt-2.5 text-xs font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-[11px] leading-5 text-slate-400">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-cyan-300">
              Platforma yondashuvi
            </p>
            <h2 className="mt-3 text-3xl font-black text-white">
              Texnologiya himoya qiladi, bilim esa oldini oladi.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Ko‘plab raqamli xavflar insonning birgina shoshilinch qaroridan foydalanadi. Shu
              sababli platforma foydalanuvchiga xatoni jazolashdan ko‘ra, xavf belgilarini
              ko‘rish, savol berish va to‘g‘ri qaror qabul qilishni o‘rgatishga qaratilgan.
            </p>
            <Link
              href="/academy"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-4 py-3 text-xs font-extrabold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-200"
            >
              O‘rganishni boshlash <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { i: GraduationCap, t: "O‘quv platformasi", d: "Darslar va amaliy mashqlar" },
              { i: Building2, t: "Tashkilotlar uchun", d: "Jamoa xabardorligini oshirish" },
              { i: ShieldCheck, t: "Xavfsiz simulyatsiya", d: "Haqiqiy zararli havolalarsiz" },
              { i: Code2, t: "Zamonaviy arxitektura", d: "Next.js, Prisma va PostgreSQL" },
            ].map((x) => (
              <div
                key={x.t}
                className="rounded-2xl border border-white/10 bg-[#09172A] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30"
              >
                <x.i className="h-6 w-6 text-cyan-300" />
                <h3 className="mt-4 text-sm font-bold text-white">{x.t}</h3>
                <p className="mt-1 text-xs text-slate-500">{x.d}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {principles.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-white/10 bg-white/[.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/25"
            >
              <p.icon className="h-6 w-6 text-cyan-300" />
              <h3 className="mt-4 font-bold text-white">{p.title}</h3>
              <p className="mt-2 text-xs leading-6 text-slate-500">{p.desc}</p>
            </div>
          ))}
        </div>

        <AnimatedContactSection />
      </section>
    </MarketingShell>
  );
}
