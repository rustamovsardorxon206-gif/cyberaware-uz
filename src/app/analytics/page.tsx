import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FlaskConical,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";

const kpis = [
  {
    label: "Xavfsizlik indeksi",
    value: "84%",
    delta: "+12%",
    note: "Oxirgi 3 mashg‘ulot",
    accent: "text-cyber-cyan",
  },
  {
    label: "O‘quv yakunlanishi",
    value: "86%",
    delta: "+8%",
    note: "O‘tgan oyga nisbatan",
    accent: "text-cyber-blue",
  },
  {
    label: "Phishing barqarorligi",
    value: "78%",
    delta: "+15%",
    note: "Zaif: Telegram Scams",
    accent: "text-cyber-purple",
  },
  {
    label: "Sertifikat chegarasi",
    value: "70%+",
    delta: "QR",
    note: "Rasmiy tasdiq",
    accent: "text-status-safe",
  },
];

const topicReadiness = [
  { name: "Phishing Email aniqlash", pct: 86, status: "Kuchli", bar: "bg-cyber-cyanSolid" },
  { name: "Parol va 2FA gigiyenasi", pct: 91, status: "A’lo", bar: "bg-cyber-blue" },
  { name: "Telegram Scams", pct: 68, status: "Kuchaytirish kerak", bar: "bg-status-warn" },
  { name: "SMS Fraud (Smishing)", pct: 74, status: "O‘rtacha", bar: "bg-cyber-purple" },
  { name: "Social Engineering (BEC)", pct: 79, status: "Yaxshi", bar: "bg-cyber-cyanSolid" },
];

const departments = [
  { name: "Axborot texnologiyalari (IT)", employees: 24, completed: "95%", risk: "Past" },
  { name: "Kadrlar bo‘limi (HR)", employees: 14, completed: "85%", risk: "Past" },
  { name: "Moliya va rejalashtirish", employees: 18, completed: "80%", risk: "O‘rta" },
  { name: "Buxgalteriya", employees: 21, completed: "74%", risk: "Yuqori" },
];

export default function AnalyticsPage() {
  return (
    <MarketingShell>
      <PageIntro
        eyebrow="ANALYTICS / 04"
        title={
          <>
            Natijalar va <span className="text-cyber-cyan">rivojlanish</span> tahlili
          </>
        }
        description="Har bir mashg‘ulotdan so‘ng ballar, muvaffaqiyat foizi, zaif mavzular va o‘sish dinamikasi avtomatik hisoblanadi."
      >
        <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-status-warn/40 bg-status-warnBg px-3.5 py-2 text-xs font-bold text-status-warn">
          <FlaskConical className="h-4 w-4" />
          DEMO DATA — Namuna statistikasi (haqiqiy natijalar shaxsiy kabinetda ko‘rinadi)
        </div>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* KPI Strip (tabular-nums, strictly 3 brand accents + status) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="cyber-card p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                  {k.label}
                </p>
                <span className="rounded-md bg-surface-inset px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink-muted">
                  DEMO
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-2.5">
                <p className={`font-mono text-3xl font-black tabular-nums ${k.accent}`}>
                  {k.value}
                </p>
                <span className="rounded-md bg-status-safeBg px-1.5 py-0.5 font-mono text-[11px] font-bold tabular-nums text-status-safe">
                  {k.delta}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-ink-muted">{k.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Topic Progress + Sticky-Header Department Table */}
          <div className="space-y-6">
            <div className="cyber-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <BarChart3 className="h-5 w-5 text-cyber-cyan" />
                  <h2 className="text-lg font-extrabold text-ink-primary">
                    Mavzular bo‘yicha tayyorgarlik
                  </h2>
                </div>
                <span className="rounded-full border border-status-warn/40 bg-status-warnBg px-3 py-1 font-mono text-[11px] font-bold text-status-warn">
                  DEMO DATA
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {topicReadiness.map((t) => (
                  <div key={t.name}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-ink-primary">{t.name}</span>
                      <span className="font-mono font-bold tabular-nums text-ink-primary">
                        {t.pct}% · <span className="font-sans font-medium text-ink-muted">{t.status}</span>
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-surface-inset">
                      <div className={`h-full rounded-full ${t.bar}`} style={{ width: `${t.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cyber-card overflow-hidden">
              <div className="border-b border-line-subtle px-6 py-4">
                <h3 className="text-sm font-extrabold text-ink-primary">
                  Bo‘limlar kesimida (namuna jadvali)
                </h3>
              </div>
              <div className="max-h-72 overflow-auto">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 bg-surface-elevated text-[11px] uppercase tracking-wider text-ink-muted">
                    <tr className="border-b border-line-subtle">
                      <th className="px-6 py-3 font-bold">Bo‘lim</th>
                      <th className="px-4 py-3 font-bold">Xodimlar</th>
                      <th className="px-4 py-3 font-bold">Yakunlangan</th>
                      <th className="px-6 py-3 font-bold">Xavf darajasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line-subtle">
                    {departments.map((d) => (
                      <tr key={d.name} className="transition hover:bg-surface-hover">
                        <td className="px-6 py-3.5 font-semibold text-ink-primary">{d.name}</td>
                        <td className="px-4 py-3.5 font-mono tabular-nums text-ink-secondary">
                          {d.employees}
                        </td>
                        <td className="px-4 py-3.5 font-mono font-bold tabular-nums text-cyber-cyan">
                          {d.completed}
                        </td>
                        <td className="px-6 py-3.5">
                          <span
                            className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                              d.risk === "Yuqori"
                                ? "bg-status-dangerBg text-status-danger"
                                : d.risk === "O‘rta"
                                ? "bg-status-warnBg text-status-warn"
                                : "bg-status-safeBg text-status-safe"
                            }`}
                          >
                            {d.risk}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Live Portal Card */}
          <div className="cyber-card flex flex-col justify-between p-6 sm:p-8">
            <div>
              <span className="neon-icon-box h-11 w-11">
                <TrendingUp className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold tracking-tight text-ink-primary">
                O‘zingizning haqiqiy natijalaringizni ko‘ring
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">
                Shaxsiy kabinetga kirsangiz, topshirgan testlaringiz tarixi, xato qilingan savollar
                tahlili va shaxsiy QR sertifikatlaringiz real vaqtda ko‘rinadi.
              </p>
              <ul className="mt-5 space-y-2.5 text-xs font-medium text-ink-primary">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-status-safe" />
                  Har bir urinish bo‘yicha aniq ball va vaqt
                </li>
                <li className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-status-warn" />
                  Zaif mavzular bo‘yicha AI tavsiyalar
                </li>
              </ul>
            </div>

            <div className="mt-7">
              <Link href="/login" className="cyber-btn-primary text-xs">
                Shaxsiy natijalarga kirish <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
