import Link from "next/link";
import { ArrowRight, GraduationCap, ShieldCheck } from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";
import { SimulatorDemo } from "@/components/SimulatorDemo";

export default function SimulatorPage() {
  return (
    <MarketingShell>
      <PageIntro
        eyebrow="INTERACTIVE LAB / 03"
        title={
          <>
            Shubhali xabarni{" "}
            <span className="text-sky-600 dark:text-cyan-300">aniqlay olasizmi?</span>
          </>
        }
        description="Inbox Simulator orqali Email, Telegram, SMS va ijtimoiy muhandislik hujumlarining haqiqiy belgilarini xavfsiz muhitda aniqlang."
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <span className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-200">
            ● Xavfsiz demo muhit
          </span>
          <span className="rounded-xl border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink-muted dark:border-storm-700 dark:bg-storm-900 dark:text-storm-300">
            8 ta interaktiv ssenariy
          </span>
        </div>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SimulatorDemo />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-6 shadow-sm dark:border-storm-700/70 dark:bg-storm-900">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-cyan-400/15 dark:text-cyan-300">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-ink">
                Tashkilotingiz kampaniyalarida rasmiy test topshirishga tayyormisiz?
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                Shaxsiy kabinetga kirib, baholanadigan testlardan o‘ting va QR sertifikat oling.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/training"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-canvas px-4 py-2.5 text-xs font-bold text-ink transition hover:bg-surface-2 dark:border-storm-700 dark:bg-storm-800 dark:text-storm-100"
            >
              <ShieldCheck className="h-4 w-4 text-sky-600 dark:text-cyan-300" /> Mashg‘ulotlar
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-sky-700 dark:bg-cyan-300 dark:text-storm-950 dark:hover:bg-cyan-200"
            >
              Kabinetga kirish <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
