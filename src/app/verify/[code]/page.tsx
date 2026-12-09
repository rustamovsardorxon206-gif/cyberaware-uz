"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Award, CheckCircle2, Printer, ShieldCheck } from "lucide-react";

interface CertData {
  certificateCode: string;
  fullName: string;
  organization: string;
  department: string | null;
  position: string | null;
  campaignTitle: string;
  scorePercent: number;
  completedAt: string;
}

export default function VerifyCertificatePage() {
  const params = useParams<{ code: string }>();
  const [cert, setCert] = useState<CertData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/v1/verify/${params.code}`)
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) setError(d.error || "Sertifikat topilmadi");
        else setCert(d);
      })
      .catch(() => setError("Tekshirishda xatolik"));
  }, [params.code]);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="cyber-card max-w-md p-8 text-center">
          <ShieldCheck className="mx-auto h-10 w-10 text-rose-500" />
          <h1 className="mt-3 text-lg font-bold">Sertifikat tasdiqlanmadi</h1>
          <p className="mt-2 text-sm text-slate-400">{error}</p>
        </div>
      </div>
    );
  }

  if (!cert) {
    return <div className="flex min-h-screen items-center justify-center text-sm text-slate-400">Tekshirilmoqda...</div>;
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="cyber-card relative w-full max-w-2xl overflow-hidden border-2 border-cyan-500/40 p-8 sm:p-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-cyan-500">
            <ShieldCheck className="h-6 w-6" />
            <span className="font-bold">CyberLearn Security</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
            <CheckCircle2 className="h-4 w-4" /> Tasdiqlangan sertifikat
          </span>
        </div>

        <div className="my-8 text-center">
          <Award className="mx-auto h-14 w-14 text-cyan-400" />
          <div className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Kiberxavfsizlik Savodxonligi Sertifikati
          </div>
          <h1 className="mt-3 text-3xl font-extrabold">{cert.fullName}</h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {cert.organization} {cert.department ? `· ${cert.department}` : ""}{" "}
            {cert.position ? `(${cert.position})` : ""}
          </p>
          <p className="mt-4 text-sm">
            <strong>«{cert.campaignTitle}»</strong> amaliy kiberxavfsizlik mashg‘ulotini{" "}
            <span className="font-bold text-emerald-400">{cert.scorePercent}%</span> natija bilan muvaffaqiyatli yakunladi.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 text-xs text-slate-400 dark:border-[#1E2D45]">
          <div>
            Sertifikat kodi: <strong className="font-mono text-cyan-400">{cert.certificateCode}</strong>
          </div>
          <div>Sana: {new Date(cert.completedAt).toLocaleDateString("uz-UZ")}</div>
          <button
            type="button"
            onClick={() => window.print()}
            className="cyber-btn-secondary print:hidden"
          >
            <Printer className="h-4 w-4" /> PDF chop etish
          </button>
        </div>
      </div>
    </div>
  );
}
