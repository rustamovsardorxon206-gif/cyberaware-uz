import Link from "next/link";
import { ArrowRight, Building2, FileSpreadsheet, Layers, ShieldCheck, Users } from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";

const capabilities = [
  {
    icon: Users,
    title: "Xodimlar va bo‘limlar guruhlari",
    text: "Tashkilotingiz xodimlarini bo‘limlar va hududlar bo‘yicha guruhlang, maxsus taklif havolalari orqali tez ulash imkoniyatidan foydalaning.",
  },
  {
    icon: Layers,
    title: "O‘quv kampaniyalari",
    text: "Phishing, ijtimoiy muhandislik va parol gigiyenasi bo‘yicha maqsadli o‘quv va sinov kampaniyalarini ishga tushiring.",
  },
  {
    icon: FileSpreadsheet,
    title: "Moslashuvchan test importi va hisobotlar",
    text: "Excel (`.xlsx`), CSV, JSON yoki ZIP formatidagi tayyor ssenariylarni yuklang hamda natijalarni CSV va ZIP ko‘rinishida eksport qiling.",
  },
  {
    icon: ShieldCheck,
    title: "Real vaqt monitoringi va QR sertifikatlar",
    text: "Xodimlarning o‘sish dinamikasini, zaif mavzular xaritasini kuzating va muvaffaqiyatli bitiruvchilarga tekshiriladigan sertifikat bering.",
  },
];

export default function OrganizationsPage() {
  return (
    <MarketingShell>
      <PageIntro
        eyebrow="ORGANIZATIONS / 07"
        title={
          <>
            Tashkilotlar uchun <span className="text-cyan-300">kiber-madaniyat</span> tizimi
          </>
        }
        description="Jamoangizning kiberxavfsizlikka tayyorgarligini tizimli o‘lchang, zaif nuqtalarni aniqlang va amaliy mashg‘ulotlar bilan xavfni kamaytiring."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {capabilities.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="rounded-2xl border border-white/10 bg-[#09172A] p-6 sm:p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-lg font-bold text-white">{c.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">{c.text}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-cyan-300/20 bg-gradient-to-r from-[#0A1D36] to-[#081526] p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-300">
              <Building2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">
                Tashkilotingizni platformaga ulamoqchimisiz?
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Taklif havolangiz bo‘lsa, xodim sifatida tizimga kiring yoki biz bilan bog‘laning.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
            >
              Aloqaga chiqish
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
