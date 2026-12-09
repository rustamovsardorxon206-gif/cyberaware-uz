"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, Play, CheckCircle2, Lock, Award, LogOut, Clock, Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  department: string | null;
  position: string | null;
  organization: { name: string };
}

interface CampaignItem {
  id: string;
  title: string;
  description: string | null;
  groupName: string;
  durationMinutes: number;
  passingScore: number;
  scenarioCount: number;
  attempt: {
    id: string;
    status: string;
    scorePercent: number;
    remainingSeconds: number;
    certificateCode: string | null;
    aiCoachSummary: string | null;
    _count: { answers: number };
  } | null;
}

export default function EmployeeDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [campaigns, setCampaigns] = useState<CampaignItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/v1/auth/me").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/v1/learning/campaigns").then((r) => (r.ok ? r.json() : null)),
    ]).then(([me, camp]) => {
      if (!me?.user) {
        router.push("/login");
        return;
      }
      setUser(me.user);
      setCampaigns(camp?.campaigns || []);
      setLoading(false);
    });
  }, [router]);

  async function handleLogout() {
    await fetch("/api/v1/auth/logout", { method: "POST" });
    router.push("/login");
  }

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-slate-400">
        Kabinet yuklanmoqda...
      </div>
    );
  }

  const completedCount = campaigns.filter((c) => c.attempt?.status === "COMPLETED").length;

  return (
    <div className="min-h-screen bg-[#F7F9FC] dark:bg-[#0B1220]">
      <header className="border-b border-slate-200 bg-white dark:border-[#1E2D45] dark:bg-[#111C2E]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold">CyberLearn</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">{user.organization.name}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button onClick={handleLogout} className="cyber-btn-secondary px-3 py-2 text-xs">
              <LogOut className="h-4 w-4" /> Chiqish
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold">
              Xush kelibsiz, {user.firstName} {user.lastName}!
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {user.department || "Xodim"} {user.position ? `· ${user.position}` : ""} · {user.email}
            </p>
          </div>
          <div className="cyber-card flex items-center gap-4 px-5 py-3">
            <div>
              <div className="text-xs text-slate-400">Yakunlangan kampaniyalar</div>
              <div className="text-xl font-bold text-cyan-500">
                {completedCount} / {campaigns.length}
              </div>
            </div>
          </div>
        </div>

        <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">
          Menga tayinlangan mashg‘ulotlar
        </h2>

        {campaigns.length === 0 ? (
          <div className="cyber-card p-8 text-center text-sm text-slate-400">
            Hozircha sizning guruhingizga faol kampaniya tayinlanmagan.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {campaigns.map((c) => {
              const att = c.attempt;
              const isCompleted = att?.status === "COMPLETED";
              const isLocked = att?.status === "LOCKED";
              const answered = att?._count.answers || 0;
              const progress = c.scenarioCount > 0 ? Math.round((answered / c.scenarioCount) * 100) : 0;

              return (
                <div key={c.id} className="cyber-card flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded-lg bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold text-cyan-500">
                        {c.groupName}
                      </span>
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" /> {att.scorePercent}%
                        </span>
                      ) : isLocked ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-0.5 text-xs font-semibold text-rose-400">
                          <Lock className="h-3.5 w-3.5" /> Bloklangan
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                          <Clock className="h-3.5 w-3.5" /> {c.durationMinutes} daqiqa
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-lg font-bold">{c.title}</h3>
                    {c.description && (
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {c.description}
                      </p>
                    )}

                    <div className="mt-4">
                      <div className="mb-1 flex justify-between text-xs text-slate-400">
                        <span>Bajarilish holati</span>
                        <span>
                          {answered} / {c.scenarioCount} vaziyat
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-[#0B1220]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    {isCompleted && att.aiCoachSummary && (
                      <div className="mt-4 rounded-xl border border-violet-500/30 bg-violet-500/10 p-3 text-xs text-slate-300">
                        <div className="mb-1 flex items-center gap-1.5 font-semibold text-violet-400">
                          <Sparkles className="h-3.5 w-3.5" /> AI Kiber-Murabbiy tavsiyasi
                        </div>
                        {att.aiCoachSummary}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <Link href={`/learning/${c.id}`} className="cyber-btn-primary flex-1">
                      <Play className="h-4 w-4" />
                      {isCompleted
                        ? "Natijalarni ko‘rish"
                        : isLocked
                        ? "Holatni tekshirish"
                        : answered > 0
                        ? "Davom ettirish"
                        : "Mashg‘ulotni boshlash"}
                    </Link>

                    {att?.certificateCode && (
                      <Link
                        href={`/verify/${att.certificateCode}`}
                        target="_blank"
                        className="cyber-btn-secondary border-emerald-500/40 text-emerald-400"
                      >
                        <Award className="h-4 w-4" /> Sertifikat
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
