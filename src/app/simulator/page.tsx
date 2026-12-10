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
            Shubhali xabarni <span className="text-cyan-300">aniqlay olasizmi?</span>
          </>
        }
        description="Inbox Simulator orqali Email, Telegram, SMS va ijtimoiy muhandislik hujumlarining haqiqiy belgilarini xavfsiz muhitda aniqlang."
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <span className="rounded-xl border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-xs font-semibold text-emerald-200">
            ● Xavfsiz demo muhit
          </span>
          <span className="rounded-xl border border-white/10 bg-white/[.04] px-4 py-2 text-xs text-slate-300">
            8 ta interaktiv ssenariy
          </span>
        </div>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SimulatorDemo />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#09172A] p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-bold text-white">
                Tashkilotingiz kampaniyalarida rasmiy test topshirishga tayyormisiz?
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Shaxsiy kabinetga kirib, baholanadigan testlardan o‘ting va QR sertifikat oling.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/training"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
            >
              <ShieldCheck className="h-4 w-4 text-cyan-300" /> Mashg‘ulotlar
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-2.5 text-xs font-bold text-[#04101E] hover:bg-cyan-200"
            >
              Kabinetga kirish <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
