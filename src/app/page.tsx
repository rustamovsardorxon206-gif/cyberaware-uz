import Link from "next/link";
import { ShieldCheck, MailWarning, BarChart3, Lock, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F7F9FC] dark:bg-[#0B1220]">
      {/* Top Navbar — STRICTLY NO ADMIN LINK OR HINT */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur dark:border-[#1E2D45] dark:bg-[#0B1220]/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500 ring-1 ring-cyan-500/30">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight">CyberLearn</span>
              <span className="ml-2 hidden rounded-md bg-cyan-500/10 px-2 py-0.5 text-[11px] font-semibold text-cyan-500 sm:inline">
                Security Portal
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/login" className="cyber-btn-primary">
              Kabinetga kirish
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
              <Sparkles className="h-3.5 w-3.5" />
              Raqamli xavfsizlik bilimdan boshlanadi
            </div>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Tashkilot xodimlari uchun{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                kiberxavfsizlik
              </span>{" "}
              amaliy o‘quv portali
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Shubhali Email, Telegram va SMS xabarlarni real simulyator muhitida baholang, har bir qaroringiz bo‘yicha ekspert tahlilini oling va rasmiy QR-verifikatsiyali sertifikatga ega bo‘ling.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/login" className="cyber-btn-primary px-6 py-3 text-base">
                Mashg‘ulotni boshlash
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/invite/yangi-xodimlar-2026" className="cyber-btn-secondary px-5 py-3 text-base">
                Taklif havolasi bilan qo‘shilish
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-[#1E2D45]">
              <div>
                <div className="text-2xl font-bold text-cyan-500">Email · TG · SMS</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Ko‘p kanalli simulyator</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-500">100% Xavfsiz</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Real havolasiz mashq</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-violet-500">AI Murabbiy</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Shaxsiy zaif mavzu tahlili</div>
              </div>
            </div>
          </div>

          {/* Right Preview Card */}
          <div className="cyber-card relative overflow-hidden p-6">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-[#1E2D45]">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="ml-2 text-xs font-medium text-slate-400">Inbox Simulator · Jonli mashq</span>
              </div>
              <span className="rounded-md bg-rose-500/15 px-2 py-0.5 text-[11px] font-semibold text-rose-400">
                Yuqori xavf
              </span>
            </div>

            <div className="space-y-3 rounded-xl bg-slate-50 p-4 dark:bg-[#0B1220]">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-sm font-semibold">Dropbox Office Support</div>
                  <div className="text-xs text-rose-400">support.services@supportservices365.com</div>
                </div>
                <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-400">
                  Jo‘natuvchi manzili
                </span>
              </div>
              <div className="text-sm font-medium">Action required: Parolingiz bugun tugaydi</div>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Hurmatli xodim, Office 365 hisobingiz paroli bugun muddati tugaydi. Eski parolingizni saqlab qolish uchun darhol tasdiqlang...
              </p>
              <div className="flex gap-2 pt-2">
                <span className="flex-1 rounded-lg bg-emerald-500/15 py-2 text-center text-xs font-semibold text-emerald-400">
                  Xavfsiz (Safe)
                </span>
                <span className="flex-1 rounded-lg bg-rose-500/20 py-2 text-center text-xs font-semibold text-rose-400 ring-1 ring-rose-500/40">
                  Shubhali (Phishing)
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-500">
                <CheckCircle2 className="h-4 w-4" />
                Darhol ekspert tahlili (Red-Flag Recap)
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Xat Office 365 haqida, lekin Dropbox nomidan va rasmiy bo‘lmagan domen orqali yuborilgan.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Feature Pillars */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: MailWarning,
              title: "Amaliy vaziyatlar simulyatori",
              desc: "Hover-to-Inspect orqali yashirin havolalarni tekshiring va xat ichidagi shubhali belgilarni toping.",
            },
            {
              icon: BarChart3,
              title: "Mavzular bo‘yicha aniq tahlil",
              desc: "Har bir xodim o‘z zaif mavzularini ko‘radi va qaysi yo‘nalishni qayta o‘rganish kerakligini biladi.",
            },
            {
              icon: Lock,
              title: "Haqqoniy imtihon va himoya",
              desc: "To‘liq ekran nazorati, forse-major vaqt saqlanishi va QR-kodli rasmiy sertifikat tizimi.",
            },
          ].map((item) => (
            <div key={item.title} className="cyber-card p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
