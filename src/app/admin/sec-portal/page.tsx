"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  LayoutDashboard,
  BarChart3,
  Radio,
  Link2,
  Target,
  BookOpen,
  Users,
  Download,
  LogOut,
  Copy,
  Check,
  Unlock,
  FileArchive,
  Plus,
  Upload,
  Camera,
  X,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
} from "recharts";
import { ThemeToggle } from "@/components/ThemeToggle";

type TabId = "dashboard" | "analytics" | "live" | "invites" | "campaigns" | "scenarios" | "employees";

interface OverviewData {
  organization: { id: string; name: string };
  kpis: {
    totalEmployees: number;
    activeCampaigns: number;
    completedCount: number;
    completionRate: number;
    avgScore: number;
    lockedCount: number;
  };
  topicStats: { code: string; nameUz: string; correct: number; total: number; accuracy: number; status: string }[];
  riskHeatmap: { department: string; scores: { topicCode: string; topicName: string; accuracy: number | null }[] }[];
  topics: { id: string; code: string; nameUz: string }[];
  employees: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    department: string | null;
    position: string | null;
    region: string | null;
    district: string | null;
    attempts: { status: string; scorePercent: number; certificateCode: string | null }[];
  }[];
  groups: { id: string; name: string; _count: { members: number; campaigns: number } }[];
  campaigns: {
    id: string;
    title: string;
    status: string;
    durationMinutes: number;
    group: { id: string; name: string };
    _count: { scenarios: number; attempts: number };
  }[];
  scenarios: {
    id: string;
    title: string;
    channel: string;
    difficulty: string;
    points: number;
    isPhishing: boolean;
    topic: { nameUz: string };
  }[];
  invites: {
    id: string;
    token: string;
    title: string;
    maxUses: number;
    usedCount: number;
    isActive: boolean;
    allowedDomain: string | null;
    group: { name: string };
    campaign: { title: string } | null;
  }[];
  recentActivity: {
    id: string;
    fullName: string;
    department: string | null;
    campaignTitle: string;
    scorePercent: number;
    tabSwitchCount: number;
  }[];
}

interface LiveAttempt {
  id: string;
  fullName: string;
  email: string;
  department: string | null;
  campaignTitle: string;
  totalScenarios: number;
  answeredCount: number;
  status: string;
  isOnline: boolean;
  remainingSeconds: number;
  tabSwitchCount: number;
  fullscreenExitCount: number;
  offlinePauseCount: number;
  scorePercent: number;
  ipAddress: string | null;
  deviceInfo: string | null;
  cameraSnapshot: string | null;
  cameraUpdatedAt: string | null;
}

export default function HiddenAdminDashboardPage() {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("dashboard");
  const [data, setData] = useState<OverviewData | null>(null);
  const [liveAttempts, setLiveAttempts] = useState<LiveAttempt[]>([]);
  const [selectedCameraId, setSelectedCameraId] = useState<string | null>(null);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  // Invite form state
  const [invOrgName, setInvOrgName] = useState("");
  const [invGroupName, setInvGroupName] = useState("");
  const [invTitle, setInvTitle] = useState("");
  const [invCampaignId, setInvCampaignId] = useState("");
  const [invMaxUses, setInvMaxUses] = useState(50);
  const [invDays, setInvDays] = useState(14);
  const [invDomain, setInvDomain] = useState("");
  const [createdInvite, setCreatedInvite] = useState<{ url: string; qr: string } | null>(null);

  // Campaign Wizard state
  const [campTitle, setCampTitle] = useState("");
  const [campGroupId, setCampGroupId] = useState("");
  const [campDuration, setCampDuration] = useState(25);
  const [campScenarioIds, setCampScenarioIds] = useState<string[]>([]);

  // ZIP import state
  const [zipMsg, setZipMsg] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    const res = await fetch("/api/v1/admin/overview");
    if (res.status === 401 || res.status === 403) {
      router.push("/admin/sec-portal/login");
      return;
    }
    if (res.ok) {
      const d = await res.json();
      setData(d);
      if (!campGroupId && d.groups[0]) setCampGroupId(d.groups[0].id);
      if (!invCampaignId && d.campaigns[0]) setInvCampaignId(d.campaigns[0].id);
    }
  }, [router, campGroupId, invCampaignId]);

  const loadLive = useCallback(async () => {
    const res = await fetch("/api/v1/admin/live-monitor");
    if (res.ok) {
      const d = await res.json();
      setLiveAttempts(d.attempts || []);
    }
  }, []);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  useEffect(() => {
    if (tab !== "live") return;
    loadLive();
    const timer = setInterval(loadLive, 5000);
    return () => clearInterval(timer);
  }, [tab, loadLive]);

  async function handleCreateInvite(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/v1/admin/invites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: invTitle || `${invOrgName} taklif havolasi`,
        organizationName: invOrgName || undefined,
        groupName: invGroupName || "Asosiy jamoa",
        campaignId: invCampaignId || null,
        maxUses: invMaxUses,
        expiresInDays: invDays,
        allowedDomain: invDomain || null,
      }),
    });
    if (res.ok) {
      const d = await res.json();
      setCreatedInvite({ url: d.inviteUrl, qr: d.qrDataUrl });
      setInvOrgName("");
      setInvGroupName("");
      setInvTitle("");
      loadOverview();
    }
  }

  async function handleToggleInvite(id: string, isActive: boolean) {
    await fetch("/api/v1/admin/invites", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, isActive: !isActive }),
    });
    loadOverview();
  }

  async function handleCreateCampaign(e: React.FormEvent) {
    e.preventDefault();
    if (!campTitle || !campGroupId || campScenarioIds.length === 0) return;
    const res = await fetch("/api/v1/admin/campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: campTitle,
        groupId: campGroupId,
        durationMinutes: campDuration,
        scenarioIds: campScenarioIds,
      }),
    });
    if (res.ok) {
      setCampTitle("");
      setCampScenarioIds([]);
      loadOverview();
    }
  }

  async function handleZipUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    setZipMsg("Yuklanmoqda...");
    const res = await fetch("/api/v1/admin/scenarios/import-zip", { method: "POST", body: fd });
    const d = await res.json();
    setZipMsg(res.ok ? d.message : d.error);
    if (res.ok) loadOverview();
  }

  async function handleUnlockAttempt(id: string) {
    await fetch(`/api/v1/admin/attempts/${id}/unlock`, { method: "POST" });
    loadLive();
    loadOverview();
  }

  async function handleLogout() {
    await fetch("/api/v1/auth/logout", { method: "POST" });
    router.push("/admin/sec-portal/login");
  }

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B132B] text-sm text-slate-400">
        Command Center yuklanmoqda...
      </div>
    );
  }

  const navItems: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "analytics", label: "Analitika & Heatmap", icon: BarChart3 },
    { id: "live", label: "Jonli kuzatuv", icon: Radio },
    { id: "invites", label: "Tashkilot & Havolalar", icon: Link2 },
    { id: "campaigns", label: "Kampaniyalar", icon: Target },
    { id: "scenarios", label: "Vaziyatlar & Hujjatlar", icon: BookOpen },
    { id: "employees", label: "Xodimlar", icon: Users },
  ];

  return (
    <div className="flex min-h-screen bg-[#F7F9FC] dark:bg-[#0B132B]">
      {/* Left Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-4 dark:border-[#3A506B]/60 dark:bg-[#1C2541] lg:flex">
        <div className="mb-6 flex items-center gap-2.5 px-2">
          <div className="neon-icon-box-active">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold">CyberLearn</div>
            <div className="text-[11px] text-cyan-500">Admin Command</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-medium transition ${
                tab === item.id
                  ? "bg-[#3A506B]/45 text-white shadow-[inset_0_0_0_1px_rgba(91,192,222,0.35)]"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#3A506B]/25"
              }`}
            >
              <span className={tab === item.id ? "neon-icon-box-active" : "neon-icon-box"}>
                <item.icon className="h-4 w-4" />
              </span>
              {item.label}
              {item.id === "live" && data.kpis.lockedCount > 0 && (
                <span className="ml-auto rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {data.kpis.lockedCount}
                </span>
              )}
            </button>
          ))}
        </nav>

        <button onClick={handleLogout} className="cyber-btn-secondary mt-4 w-full text-xs">
          <LogOut className="h-4 w-4" /> Chiqish
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-x-hidden">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-3.5 dark:border-[#3A506B]/60 dark:bg-[#1C2541]">
          <div>
            <h1 className="text-base font-bold">{data.organization.name}</h1>
            <p className="text-xs text-slate-400">P25 Kiberxavfsizlik o‘quv portali boshqaruvi</p>
          </div>
          <div className="flex items-center gap-2">
            <a href="/api/v1/admin/reports/csv" className="cyber-btn-secondary px-3 py-2 text-xs">
              <Download className="h-4 w-4" /> CSV Hisobot
            </a>
            <ThemeToggle />
          </div>
        </header>

        {/* Mobile Tab Bar */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-[#3A506B]/60 px-4 py-2 lg:hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                tab === item.id ? "bg-cyan-500 text-slate-950" : "bg-[#1C2541] text-slate-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <main className="mx-auto max-w-6xl p-6">
          {/* TAB 1: DASHBOARD */}
          {tab === "dashboard" && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Jami xodimlar", value: data.kpis.totalEmployees, color: "text-cyan-400" },
                  { label: "Faol kampaniyalar", value: data.kpis.activeCampaigns, color: "text-violet-400" },
                  {
                    label: "Yakunlaganlar",
                    value: `${data.kpis.completedCount} (${data.kpis.completionRate}%)`,
                    color: "text-emerald-400",
                  },
                  { label: "O‘rtacha natija", value: `${data.kpis.avgScore}%`, color: "text-amber-400" },
                ].map((k) => (
                  <div key={k.label} className="cyber-card p-5">
                    <div className="text-xs text-slate-400">{k.label}</div>
                    <div className={`mt-2 text-3xl font-extrabold ${k.color}`}>{k.value}</div>
                  </div>
                ))}
              </div>

              {/* Topic Accuracy Chart */}
              <div className="cyber-card p-6">
                <h2 className="mb-4 text-sm font-bold">Mavzular bo‘yicha guruh natijalari (To‘g‘ri javoblar %)</h2>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.topicStats}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E2D45" />
                      <XAxis dataKey="nameUz" tick={{ fill: "#94A3B8", fontSize: 11 }} />
                      <YAxis domain={[0, 100]} tick={{ fill: "#94A3B8", fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#111C2E",
                          borderColor: "#1E2D45",
                          borderRadius: 12,
                          fontSize: 12,
                        }}
                      />
                      <Bar dataKey="accuracy" radius={[8, 8, 0, 0]}>
                        {data.topicStats.map((entry) => (
                          <Cell
                            key={entry.code}
                            fill={entry.accuracy < 70 ? "#EF4444" : entry.accuracy < 85 ? "#F59E0B" : "#22C55E"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="cyber-card p-6">
                <h2 className="mb-4 text-sm font-bold">Oxirgi yakunlangan mashg‘ulotlar</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 text-slate-400 dark:border-[#3A506B]/60">
                      <tr>
                        <th className="py-2.5">Xodim</th>
                        <th>Bo‘lim</th>
                        <th>Kampaniya</th>
                        <th>Natija</th>
                        <th>Tab Switch</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-[#1E2D45]">
                      {data.recentActivity.map((a) => (
                        <tr key={a.id}>
                          <td className="py-3 font-semibold">{a.fullName}</td>
                          <td className="text-slate-400">{a.department || "—"}</td>
                          <td>{a.campaignTitle}</td>
                          <td>
                            <span
                              className={`rounded-full px-2 py-0.5 font-bold ${
                                a.scorePercent >= 75
                                  ? "bg-emerald-500/15 text-emerald-400"
                                  : "bg-rose-500/15 text-rose-400"
                              }`}
                            >
                              {a.scorePercent}%
                            </span>
                          </td>
                          <td>{a.tabSwitchCount} / 3</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ANALYTICS & RISK HEATMAP */}
          {tab === "analytics" && (
            <div className="space-y-6">
              <div className="cyber-card p-6">
                <h2 className="mb-4 text-sm font-bold">Mavzular kesimida eng zaif nuqtalar (P25 Asosiy tahlil)</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#3A506B]/60 text-xs text-slate-400">
                      <tr>
                        <th className="py-2.5">Mavzu</th>
                        <th>To‘g‘ri / Jami</th>
                        <th>Aniqlik %</th>
                        <th>Holat</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E2D45]">
                      {data.topicStats.map((t) => (
                        <tr key={t.code}>
                          <td className="py-3 font-semibold">{t.nameUz}</td>
                          <td className="text-xs text-slate-400">
                            {t.correct} / {t.total}
                          </td>
                          <td className="font-bold">{t.accuracy}%</td>
                          <td>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                t.accuracy < 70
                                  ? "bg-rose-500/15 text-rose-400"
                                  : t.accuracy < 85
                                  ? "bg-amber-500/15 text-amber-400"
                                  : "bg-emerald-500/15 text-emerald-400"
                              }`}
                            >
                              {t.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Risk Heatmap */}
              <div className="cyber-card p-6">
                <h2 className="mb-1 text-sm font-bold">Kiberxavfsizlik Xavf Xaritasi (Bo‘lim × Mavzu)</h2>
                <p className="mb-4 text-xs text-slate-400">
                  Qizil (&lt;70%) — qayta trening zarur, Sariq (70–84%) — yaxshilash kerak, Yashil (85%+) — barqaror
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#3A506B]/60 text-slate-400">
                        <th className="py-2.5">Bo‘lim</th>
                        {data.topics.map((t) => (
                          <th key={t.id} className="px-2 text-center">
                            {t.nameUz}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E2D45]">
                      {data.riskHeatmap.map((row) => (
                        <tr key={row.department}>
                          <td className="py-3 font-semibold">{row.department}</td>
                          {row.scores.map((cell) => (
                            <td key={cell.topicCode} className="px-2 py-2 text-center">
                              {cell.accuracy === null ? (
                                <span className="text-slate-500">—</span>
                              ) : (
                                <span
                                  className={`inline-block w-16 rounded-lg py-1 font-bold ${
                                    cell.accuracy < 70
                                      ? "bg-rose-500/20 text-rose-400"
                                      : cell.accuracy < 85
                                      ? "bg-amber-500/20 text-amber-400"
                                      : "bg-emerald-500/20 text-emerald-400"
                                  }`}
                                >
                                  {cell.accuracy}%
                                </span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: LIVE PROCTORING MONITOR */}
          {tab === "live" && (
            <div className="cyber-card p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold">Jonli kuzatuv (Live Proctoring · 5 soniyada yangilanadi)</h2>
                  <p className="text-xs text-slate-400">
                    Xodimlar qurilmasi, IP manzili, savol tartibi, tab-switch va ZIP audit loglari
                  </p>
                </div>
                <button onClick={loadLive} className="cyber-btn-secondary text-xs">
                  Yangilash
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#3A506B]/60 text-slate-400">
                    <tr>
                      <th className="py-2.5">Kamera</th>
                      <th>Xodim / Email</th>
                      <th>IP & Qurilma</th>
                      <th>Savol</th>
                      <th>Tab / Esc</th>
                      <th>Holat</th>
                      <th>Amallar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E2D45]">
                    {liveAttempts.map((a) => (
                      <tr key={a.id}>
                        <td className="py-2 pr-3">
                          {a.cameraSnapshot ? (
                            <button
                              type="button"
                              onClick={() => setSelectedCameraId(a.id)}
                              className="group relative block h-12 w-16 overflow-hidden rounded-lg border border-cyan-400/30 bg-black"
                              title="Kattalashtirib ko‘rish"
                            >
                              <img
                                src={a.cameraSnapshot}
                                alt={a.fullName}
                                className="h-full w-full object-cover transition group-hover:scale-105"
                              />
                              {a.isOnline && (
                                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                              )}
                            </button>
                          ) : (
                            <span className="inline-flex h-12 w-16 items-center justify-center rounded-lg border border-white/10 bg-[#0B1220] text-[10px] text-slate-500">
                              <Camera className="h-4 w-4" />
                            </span>
                          )}
                        </td>
                        <td className="py-3">
                          <div className="font-semibold">{a.fullName}</div>
                          <div className="text-[11px] text-slate-400">{a.email}</div>
                        </td>
                        <td>
                          <div className="font-mono text-[11px] text-cyan-400">{a.ipAddress || "—"}</div>
                          <div className="max-w-[180px] truncate text-[10px] text-slate-400">{a.deviceInfo}</div>
                        </td>
                        <td>
                          {a.answeredCount} / {a.totalScenarios}
                        </td>
                        <td>
                          <span className={a.tabSwitchCount >= 2 ? "font-bold text-rose-400" : ""}>
                            {a.tabSwitchCount}/3
                          </span>{" "}
                          · Esc: {a.fullscreenExitCount}
                        </td>
                        <td>
                          <span
                            className={`rounded-full px-2 py-0.5 font-semibold ${
                              a.status === "LOCKED"
                                ? "bg-rose-500/20 text-rose-400"
                                : a.status === "PAUSED_OFFLINE"
                                ? "bg-amber-500/20 text-amber-400"
                                : a.status === "COMPLETED"
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "bg-cyan-500/20 text-cyan-400"
                            }`}
                          >
                            {a.status}
                          </span>
                        </td>
                        <td className="space-x-1.5">
                          {(a.status === "LOCKED" || a.status === "PAUSED_OFFLINE") && (
                            <button
                              onClick={() => handleUnlockAttempt(a.id)}
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 px-2 py-1 text-[11px] font-semibold text-emerald-400 hover:bg-emerald-500 hover:text-slate-950"
                            >
                              <Unlock className="h-3 w-3" /> Ruxsat berish
                            </button>
                          )}
                          <a
                            href={`/api/v1/admin/attempts/${a.id}/telemetry-zip`}
                            className="inline-flex items-center gap-1 rounded-lg bg-slate-700/40 px-2 py-1 text-[11px] font-semibold text-cyan-400 hover:bg-cyan-500/20"
                          >
                            <FileArchive className="h-3 w-3" /> ZIP Log
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {selectedCameraId && (() => {
                const cam = liveAttempts.find((x) => x.id === selectedCameraId);
                if (!cam) return null;
                return (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#09172A] shadow-2xl">
                      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                        <div>
                          <div className="flex items-center gap-2 text-sm font-bold text-white">
                            <Camera className="h-4 w-4 text-cyan-400" />
                            <span>{cam.fullName}</span>
                            {cam.isOnline && (
                              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-300">
                                ● LIVE
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400">
                            {cam.email} · Savol: {cam.answeredCount}/{cam.totalScenarios} · Tab: {cam.tabSwitchCount}/3
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedCameraId(null)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="bg-black p-3">
                        {cam.cameraSnapshot ? (
                          <img
                            src={cam.cameraSnapshot}
                            alt={cam.fullName}
                            className="mx-auto max-h-[340px] w-full rounded-xl object-contain"
                          />
                        ) : (
                          <div className="flex h-56 items-center justify-center text-xs text-slate-400">
                            Kamera kadri hali kelmagan
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-[11px] text-slate-400">
                        <span>IP: {cam.ipAddress || "—"}</span>
                        <span>
                          Oxirgi kadr:{" "}
                          {cam.cameraUpdatedAt
                            ? new Date(cam.cameraUpdatedAt).toLocaleTimeString("uz-UZ")
                            : "—"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* TAB 4: ORGANIZATIONS & INVITE LINKS + QR */}
          {tab === "invites" && (
            <div className="grid gap-6 lg:grid-cols-12">
              <form onSubmit={handleCreateInvite} className="cyber-card space-y-4 p-6 lg:col-span-5">
                <h2 className="text-sm font-bold">Yangi tashkilot / jamoa uchun taklif havolasi</h2>
                <input
                  value={invOrgName}
                  onChange={(e) => setInvOrgName(e.target.value)}
                  placeholder="Tashkilot nomi (masalan: Toshkent shahar hokimiyati)"
                  className="cyber-input"
                  required
                />
                <input
                  value={invGroupName}
                  onChange={(e) => setInvGroupName(e.target.value)}
                  placeholder="Jamoa / Bo‘lim nomi (masalan: Kadrlar va Moliya)"
                  className="cyber-input"
                  required
                />
                <input
                  value={invTitle}
                  onChange={(e) => setInvTitle(e.target.value)}
                  placeholder="Havola sarlavhasi (ixtiyoriy)"
                  className="cyber-input"
                />
                <div>
                  <label className="mb-1 block text-xs text-slate-400">Biriktiriladigan kampaniya</label>
                  <select
                    value={invCampaignId}
                    onChange={(e) => setInvCampaignId(e.target.value)}
                    className="cyber-input"
                  >
                    {data.campaigns.map((c) => (
                      <option key={c.id} value={c.id}>{c.title}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">Maksimal xodim soni</label>
                    <input
                      type="number"
                      min={1}
                      value={invMaxUses}
                      onChange={(e) => setInvMaxUses(Number(e.target.value))}
                      className="cyber-input"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">Muddati (kun)</label>
                    <input
                      type="number"
                      min={1}
                      value={invDays}
                      onChange={(e) => setInvDays(Number(e.target.value))}
                      className="cyber-input"
                    />
                  </div>
                </div>
                <input
                  value={invDomain}
                  onChange={(e) => setInvDomain(e.target.value)}
                  placeholder="Faqat ma’lum domen (ixtiyoriy, masalan: gov.uz)"
                  className="cyber-input"
                />
                <button type="submit" className="cyber-btn-primary w-full">
                  <Plus className="h-4 w-4" /> Ishlaydigan link va QR-kod yaratish
                </button>

                {createdInvite && (
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-center">
                    <div className="text-xs font-bold text-emerald-400">Taklif havolasi tayyor!</div>
                    <img src={createdInvite.qr} alt="QR Code" className="mx-auto my-3 h-40 w-40 rounded-lg bg-white p-2" />
                    <div className="break-all font-mono text-[11px] text-cyan-300">{createdInvite.url}</div>
                  </div>
                )}
              </form>

              <div className="cyber-card p-6 lg:col-span-7">
                <h2 className="mb-4 text-sm font-bold">Saqlangan taklif havolalari</h2>
                <div className="space-y-3">
                  {data.invites.map((inv) => {
                    const url =
                      typeof window !== "undefined" ? `${window.location.origin}/invite/${inv.token}` : `/invite/${inv.token}`;
                    return (
                      <div key={inv.id} className="rounded-xl border border-[#3A506B]/60 p-4">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-sm font-bold">{inv.title}</div>
                            <div className="text-xs text-slate-400">
                              Jamoa: {inv.group.name} · Foydalanilgan: {inv.usedCount} / {inv.maxUses}
                            </div>
                          </div>
                          <button
                            onClick={() => handleToggleInvite(inv.id, inv.isActive)}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                              inv.isActive
                                ? "bg-emerald-500/15 text-emerald-400"
                                : "bg-rose-500/15 text-rose-400"
                            }`}
                          >
                            {inv.isActive ? "Faol (O‘chirish)" : "Bloklangan"}
                          </button>
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                          <code className="flex-1 truncate rounded-lg bg-[#0B132B] px-2.5 py-1.5 text-[11px] text-cyan-400">
                            {url}
                          </code>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(url);
                              setCopiedToken(inv.token);
                              setTimeout(() => setCopiedToken(null), 2000);
                            }}
                            className="cyber-btn-secondary px-2.5 py-1.5 text-xs"
                          >
                            {copiedToken === inv.token ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: CAMPAIGNS + WIZARD */}
          {tab === "campaigns" && (
            <div className="grid gap-6 lg:grid-cols-12">
              <form onSubmit={handleCreateCampaign} className="cyber-card space-y-4 p-6 lg:col-span-7">
                <h2 className="text-sm font-bold">Yangi kampaniya yaratish</h2>
                <input
                  value={campTitle}
                  onChange={(e) => setCampTitle(e.target.value)}
                  placeholder="Kampaniya nomi (masalan: Bahorgi Phishing Mashg‘uloti)"
                  className="cyber-input"
                  required
                />
                <div className="grid grid-cols-2 gap-3">
                  <select value={campGroupId} onChange={(e) => setCampGroupId(e.target.value)} className="cyber-input">
                    {data.groups.map((g) => (
                      <option key={g.id} value={g.id}>{g.name}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={5}
                    value={campDuration}
                    onChange={(e) => setCampDuration(Number(e.target.value))}
                    className="cyber-input"
                    placeholder="Daqiqa"
                  />
                </div>
                <div>
                  <div className="mb-2 text-xs font-semibold text-slate-400">
                    Vaziyatlarni tanlang ({campScenarioIds.length} ta tanlandi)
                  </div>
                  <div className="max-h-56 space-y-1.5 overflow-y-auto rounded-xl border border-[#3A506B]/60 p-3">
                    {data.scenarios.map((s) => {
                      const checked = campScenarioIds.includes(s.id);
                      return (
                        <label key={s.id} className="flex cursor-pointer items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setCampScenarioIds((prev) =>
                                checked ? prev.filter((x) => x !== s.id) : [...prev, s.id]
                              )
                            }
                          />
                          <span className="font-semibold text-cyan-400">[{s.channel}]</span>
                          <span className="truncate">{s.title}</span>
                          <span className="ml-auto text-[10px] text-slate-400">{s.difficulty}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
                <button type="submit" className="cyber-btn-primary w-full">
                  Kampaniyani faollashtirish
                </button>
              </form>

              <div className="cyber-card p-6 lg:col-span-5">
                <h2 className="mb-4 text-sm font-bold">Mavjud kampaniyalar</h2>
                <div className="space-y-3">
                  {data.campaigns.map((c) => (
                    <div key={c.id} className="rounded-xl border border-[#3A506B]/60 p-4">
                      <div className="text-sm font-bold">{c.title}</div>
                      <div className="mt-1 text-xs text-slate-400">
                        Guruh: {c.group.name} · {c._count.scenarios} vaziyat · {c.durationMinutes} daq
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: SCENARIOS & ZIP IMPORT */}
          {tab === "scenarios" && (
            <div className="space-y-6">
              <div className="cyber-card flex flex-wrap items-center justify-between gap-4 p-6">
                <div>
                  <h2 className="text-sm font-bold">Hujjatdan savollar bazasini yuklash</h2>
                  <p className="text-xs text-slate-400">
                    Excel (.xlsx, .xls), CSV, JSON, TXT yoki ZIP faylni yuklang (rasmli testlar ham qo‘llab-quvvatlanadi, max 15MB)
                  </p>
                  {zipMsg && <div className="mt-1.5 text-xs font-semibold text-cyan-400">{zipMsg}</div>}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a href="/api/v1/admin/scenarios/export-zip" className="cyber-btn-secondary text-xs">
                    <Download className="h-4 w-4" /> Tarjimalar bilan ZIP yuklab olish
                  </a>
                  <label className="cyber-btn-primary cursor-pointer">
                    <Upload className="h-4 w-4" /> Hujjat yuklash
                    <input type="file" accept=".zip,.xlsx,.xls,.csv,.json,.txt" onChange={handleZipUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {data.scenarios.map((s) => (
                  <div key={s.id} className="cyber-card p-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-cyan-400">
                        {s.channel} · {s.topic.nameUz}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 font-semibold ${
                          s.isPhishing ? "bg-rose-500/15 text-rose-400" : "bg-emerald-500/15 text-emerald-400"
                        }`}
                      >
                        {s.isPhishing ? "Phishing" : "Xavfsiz"} · {s.difficulty} ({s.points}b)
                      </span>
                    </div>
                    <div className="mt-2 text-sm font-bold">{s.title}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: EMPLOYEES */}
          {tab === "employees" && (
            <div className="cyber-card p-6">
              <h2 className="mb-4 text-sm font-bold">Ro‘yxatdan o‘tgan xodimlar ({data.employees.length})</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#3A506B]/60 text-slate-400">
                    <tr>
                      <th className="py-2.5">F.I.Sh. / Email</th>
                      <th>Hudud</th>
                      <th>Bo‘lim & Lavozim</th>
                      <th>Holat & Ball</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E2D45]">
                    {data.employees.map((e) => {
                      const att = e.attempts[0];
                      return (
                        <tr key={e.id}>
                          <td className="py-3">
                            <div className="font-semibold">
                              {e.firstName} {e.lastName}
                            </div>
                            <div className="text-[11px] text-slate-400">{e.email}</div>
                          </td>
                          <td className="text-slate-400">
                            {e.region || "—"} {e.district ? `· ${e.district}` : ""}
                          </td>
                          <td>
                            <div>{e.department || "—"}</div>
                            <div className="text-[11px] text-slate-400">{e.position || ""}</div>
                          </td>
                          <td>
                            {att ? (
                              <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 font-semibold text-cyan-400">
                                {att.status} · {att.scorePercent}%
                              </span>
                            ) : (
                              <span className="text-slate-500">Hali boshlamagan</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
