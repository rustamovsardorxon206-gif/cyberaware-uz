import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FlaskConical,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";

const kpis = [
  {
    label: "Xavfsizlik indeksi",
    value: "84%",
    delta: "+12% oxirgi 3 mashg‘ulotda",
    tone: "text-sky-700 dark:text-cyan-300",
    deltaTone: "text-emerald-700 dark:text-emerald-300",
  },
  {
    label: "O‘quv yakunlanishi",
    value: "86%",
    delta: "+8% o‘tgan oyga nisbatan",
    tone: "text-emerald-700 dark:text-emerald-300",
    deltaTone: "text-emerald-700 dark:text-emerald-300",
  },
  {
    label: "Phishing barqarorligi",
    value: "78%",
    delta: "Zaif yo‘nalish: Telegram Scams",
    tone: "text-amber-700 dark:text-amber-300",
    deltaTone: "text-ink-muted",
  },
  {
    label: "Sertifikat chegarasi",
    value: "70%+",
    delta: "QR-kodli rasmiy sertifikat",
    tone: "text-ink",
    deltaTone: "text-ink-muted",
  },
];

const topicReadiness = [
  { name: "Phishing Email aniqlash", pct: 86, status: "Kuchli" },
  { name: "Parol va 2FA gigiyenasi", pct: 91, status: "A’lo" },
  { name: "Telegram Scams", pct: 68, status: "Kuchaytirish kerak" },
  { name: "SMS Fraud (Smishing)", pct: 74, status: "O‘rtacha" },
  { name: "Social Engineering (BEC)", pct: 79, status: "Yaxshi" },
];

const departments = [
  { name: "Axborot texnologiyalari (IT)", pct: 95 },
  { name: "Kadrlar bo‘limi (HR)", pct: 85 },
  { name: "Moliya va rejalashtirish", pct: 80 },
  { name: "Buxgalteriya", pct: 74 },
];

export default function AnalyticsPage() {
  return (
    <MarketingShell>
      <PageIntro
        eyebrow="ANALYTICS / 04"
        title={
          <>
            Natijalar va{" "}
            <span className="text-sky-600 dark:text-cyan-300">rivojlanish</span> tahlili
          </>
        }
        description="Har bir mashg‘ulotdan so‘ng ballar, muvaffaqiyat foizi, zaif mavzular va o‘sish dinamikasi avtomatik hisoblanadi."
      >
        <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 dark:border-amber-400/35 dark:bg-amber-400/10 dark:text-amber-200">
          <FlaskConical className="h-4 w-4" />
          DEMO DATA — Quyidagi raqamlar platforma imkoniyatlarini ko‘rsatuvchi namuna statistikasi
        </div>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k) => (
            <div
              key={k.label}
              className="rounded-2xl border border-line bg-surface p-5 shadow-sm dark:border-storm-700/70 dark:bg-storm-900"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                  {k.label}
                </p>
                <span className="rounded-md bg-surface-2 px-1.5 py-0.5 text-[9px] font-extrabold text-ink-muted dark:bg-storm-800 dark:text-storm-300">
                  DEMO
                </span>
              </div>
              <p className={`mt-2.5 text-3xl font-black ${k.tone}`}>{k.value}</p>
              <p className={`mt-1.5 text-xs ${k.deltaTone}`}>{k.delta}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-8 dark:border-storm-700/70 dark:bg-storm-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <BarChart3 className="h-5 w-5 text-sky-600 dark:text-cyan-300" />
                <h2 className="text-lg font-extrabold text-ink">Mavzular bo‘yicha tayyorgarlik</h2>
              </div>
              <span className="rounded-full border border-amber-300/70 bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200">
                DEMO DATA
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {topicReadiness.map((t) => (
                <div key={t.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-ink">{t.name}</span>
                    <span className="font-extrabold text-sky-700 dark:text-cyan-300">
                      {t.pct}% · <span className="font-medium text-ink-muted">{t.status}</span>
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-surface-2 dark:bg-storm-950">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-600 to-indigo-500 dark:from-cyan-400 dark:to-sky-400"
                      style={{ width: `${t.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-line/70 pt-6 dark:border-storm-700/60">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-sky-600 dark:text-cyan-300" />
                <h3 className="text-sm font-extrabold text-ink">Bo‘limlar kesimida (namuna)</h3>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {departments.map((d) => (
                  <div
                    key={d.name}
                    className="rounded-xl border border-line/70 bg-canvas p-3.5 dark:border-storm-700/60 dark:bg-storm-950/70"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-ink">{d.name}</span>
                      <span className="font-extrabold text-emerald-700 dark:text-emerald-300">
                        {d.pct}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2 dark:bg-storm-800">
                      <div
                        className="h-full rounded-full bg-emerald-500 dark:bg-emerald-400"
                        style={{ width: `${d.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-sky-200 bg-gradient-to-b from-sky-50/80 to-surface p-6 shadow-sm sm:p-8 dark:border-storm-700/75 dark:from-storm-800/60 dark:to-storm-900">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                <TrendingUp className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-ink">
                O‘zingizning haqiqiy natijalaringizni ko‘ring
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink-muted">
                Shaxsiy kabinetga kirsangiz, topshirgan testlaringiz tarixi, xato qilingan savollar
                tahlili va shaxsiy QR sertifikatlaringiz real vaqtda ko‘rinadi.
              </p>
              <ul className="mt-5 space-y-2.5 text-xs font-medium text-ink">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                  Har bir urinish bo‘yicha aniq ball va vaqt
                </li>
                <li className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-300" />
                  Zaif mavzular bo‘yicha AI tavsiyalar
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-sky-600 dark:text-cyan-300" />
                  Tashkilot bo‘yicha real xavf xaritasi
                </li>
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-xs font-extrabold text-white transition hover:bg-sky-700 dark:bg-cyan-300 dark:text-storm-950 dark:hover:bg-cyan-200"
              >
                Shaxsiy natijalarga kirish <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
