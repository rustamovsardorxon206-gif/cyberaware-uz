import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle2, ShieldAlert, TrendingUp } from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";

const topicReadiness = [
  { name: "Phishing Email aniqlash", pct: 86, status: "Kuchli" },
  { name: "Parol va 2FA gigiyenasi", pct: 91, status: "A’lo" },
  { name: "Telegram Scams", pct: 68, status: "Kuchaytirish kerak" },
  { name: "SMS Fraud (Smishing)", pct: 74, status: "O‘rtacha" },
  { name: "Social Engineering", pct: 79, status: "Yaxshi" },
];

export default function AnalyticsPage() {
  return (
    <MarketingShell>
      <PageIntro
        eyebrow="ANALYTICS / 04"
        title={
          <>
            Natijalar va <span className="text-cyan-300">rivojlanish</span> tahlili
          </>
        }
        description="Har bir mashg‘ulotdan so‘ng ballar, muvaffaqiyat foizi, zaif mavzular va o‘sish dinamikasi avtomatik hisoblanadi."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#09172A] p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Xavfsizlik indeksi (namuna)
            </p>
            <p className="mt-2 text-3xl font-black text-cyan-300">84%</p>
            <p className="mt-1 text-xs text-emerald-300">
              Oxirgi 3 ta mashg‘ulotda +12% o‘sish
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#09172A] p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Zaif yo‘nalish
            </p>
            <p className="mt-2 text-xl font-extrabold text-amber-300">Telegram Scams</p>
            <p className="mt-1 text-xs text-slate-400">
              Tavsiya: Telegram firibgarligi bo‘limini qayta mashq qilish
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#09172A] p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Sertifikat olish chegarasi
            </p>
            <p className="mt-2 text-3xl font-black text-white">70%+</p>
            <p className="mt-1 text-xs text-slate-400">
              O‘tgan foydalanuvchiga QR-kodli sertifikat beriladi
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-white/10 bg-[#09172A] p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BarChart3 className="h-5 w-5 text-cyan-300" />
                <h2 className="text-lg font-bold text-white">Mavzular bo‘yicha tayyorgarlik</h2>
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-400">
                Namuna ko‘rinishi
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {topicReadiness.map((t) => (
                <div key={t.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">{t.name}</span>
                    <span className="font-bold text-cyan-300">
                      {t.pct}% · <span className="text-slate-400">{t.status}</span>
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#050D1B]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-400"
                      style={{ width: `${t.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-cyan-300/20 bg-gradient-to-b from-[#0A1E38] to-[#081526] p-6 sm:p-8">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-300">
                <TrendingUp className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-white">
                O‘zingizning haqiqiy natijalaringizni ko‘ring
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Shaxsiy kabinetga kirsangiz, topshirgan testlaringiz tarixi, xato qilingan
                savollar tahlili va shaxsiy sertifikatlaringiz real vaqtda ko‘rinadi.
              </p>
              <ul className="mt-5 space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  Har bir urinish bo‘yicha aniq ball va vaqt
                </li>
                <li className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-amber-300" />
                  Zaif mavzular bo‘yicha tavsiyalar
                </li>
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-xs font-bold text-[#04101E] hover:bg-cyan-200"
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
