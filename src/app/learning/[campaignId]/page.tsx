"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldAlert,
  ShieldCheck,
  Mail,
  Send,
  MessageSquare,
  Paperclip,
  ExternalLink,
  Clock,
  Maximize2,
  Lock,
  WifiOff,
  CheckCircle2,
  XCircle,
  Sparkles,
  Award,
  Globe,
  AlertTriangle,
  Camera,
  VideoOff,
} from "lucide-react";

interface ScenarioItem {
  id: string;
  topicNameUz: string;
  topicNameRu?: string | null;
  topicNameEn?: string | null;
  channel: "EMAIL" | "TELEGRAM" | "SMS";
  difficulty: "EASY" | "MEDIUM" | "HARD";
  points: number;
  title: string;
  senderName: string;
  senderEmail: string;
  replyTo?: string | null;
  subject: string;
  body: string;
  linkText?: string | null;
  hiddenUrl?: string | null;
  attachmentName?: string | null;
  imageData?: string | null;
  translations?: Record<string, { title: string; subject: string; body: string; linkText?: string; explanation?: string; redFlags?: string[] }>;
  answered: {
    selectedIsPhishing: boolean;
    clickedRedFlag?: string | null;
    isCorrect: boolean;
    earnedPoints: number;
    actualIsPhishing: boolean;
    explanation: string;
    redFlags: string[];
  } | null;
}

interface AttemptInfo {
  id: string;
  status: "IN_PROGRESS" | "PAUSED_OFFLINE" | "LOCKED" | "COMPLETED";
  remainingSeconds: number;
  tabSwitchCount: number;
  scorePercent: number;
  earnedPoints: number;
  maxPoints: number;
  certificateCode: string | null;
  aiCoachSummary: string | null;
  ipAddress: string;
}

export default function ProctoredSimulatorPage() {
  const params = useParams<{ campaignId: string }>();
  const router = useRouter();

  const [userEmail, setUserEmail] = useState("");
  const [attempt, setAttempt] = useState<AttemptInfo | null>(null);
  const [campaignTitle, setCampaignTitle] = useState("");
  const [scenarios, setScenarios] = useState<ScenarioItem[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredUrl, setHoveredUrl] = useState<string | null>(null);
  const [selectedRedFlag, setSelectedRedFlag] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Proctoring states
  const [examStarted, setExamStarted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [warningBanner, setWarningBanner] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState(false);
  const [blurScreen, setBlurScreen] = useState(false);
  const [cameraStatus, setCameraStatus] = useState<"idle" | "active" | "denied">("idle");
  const [cameraExpanded, setCameraExpanded] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);
  const previewVideoRef = useRef<HTMLVideoElement | null>(null);
  const examVideoRef = useRef<HTMLVideoElement | null>(null);

  // Language / AI Translation state
  const [lang, setLang] = useState<"uz" | "ru" | "en">("uz");
  const [translating, setTranslating] = useState(false);

  // Completion summary
  const [finalReport, setFinalReport] = useState<{
    scorePercent: number;
    passed: boolean;
    topicBreakdown: { topic: string; correct: number; total: number; accuracy: number }[];
    weakTopics: { topic: string; accuracy: number }[];
    aiCoachSummary: string;
    certificateCode: string | null;
  } | null>(null);

  const remainingRef = useRef(1500);
  const activeIdxRef = useRef(0);
  activeIdxRef.current = activeIdx;

  // Initial load
  useEffect(() => {
    fetch("/api/v1/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d?.user) return router.push("/login");
        setUserEmail(d.user.email);
      });

    fetch("/api/v1/learning/attempts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        campaignId: params.campaignId,
        deviceInfo: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 100) : "Web",
      }),
    })
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) {
          router.push("/learning");
          return;
        }
        setAttempt(d.attempt);
        remainingRef.current = d.attempt.remainingSeconds;
        setCampaignTitle(d.campaign.title);
        setScenarios(d.scenarios);
        if (d.attempt.status === "COMPLETED") {
          setExamStarted(true);
        }
      });
  }, [params.campaignId, router]);

  const sendProctorEvent = useCallback(
    async (event: string, extra?: { cameraSnapshot?: string }) => {
      if (!attempt || attempt.status === "COMPLETED") return;
      try {
        const res = await fetch(`/api/v1/learning/attempts/${attempt.id}/proctor`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            event,
            remainingSeconds: remainingRef.current,
            currentQuestionIdx: activeIdxRef.current,
            ...(extra?.cameraSnapshot ? { cameraSnapshot: extra.cameraSnapshot } : {}),
          }),
        });
        if (res.ok) {
          const d = await res.json();
          setAttempt((prev) =>
            prev
              ? {
                  ...prev,
                  status: d.status,
                  tabSwitchCount: d.tabSwitchCount ?? prev.tabSwitchCount,
                }
              : prev
          );
        }
      } catch {
        // Offline detected
      }
    },
    [attempt]
  );

  // Countdown timer + 15-second server heartbeat
  useEffect(() => {
    if (!examStarted || !attempt || attempt.status !== "IN_PROGRESS" || isOffline) return;

    const tick = setInterval(() => {
      remainingRef.current = Math.max(0, remainingRef.current - 1);
      setAttempt((prev) => (prev ? { ...prev, remainingSeconds: remainingRef.current } : prev));
    }, 1000);

    const beat = setInterval(() => {
      sendProctorEvent("HEARTBEAT");
    }, 15000);

    return () => {
      clearInterval(tick);
      clearInterval(beat);
    };
  }, [examStarted, attempt?.status, isOffline, sendProctorEvent]);

  // Anti-cheat listeners (Tab switch 3x, Fullscreen Esc, DevTools, PrintScreen, Offline Force-Majeure)
  useEffect(() => {
    if (!examStarted || !attempt || attempt.status !== "IN_PROGRESS") return;

    const onVisibility = () => {
      if (document.hidden) {
        sendProctorEvent("TAB_SWITCH");
        setWarningBanner(
          "Diqqat! Boshqa oynaga/tabga o‘tish qayd etildi. 3 marta takrorlansa test avtomatik bloklanadi!"
        );
      }
    };

    const onFullscreenChange = () => {
      const fs = Boolean(document.fullscreenElement);
      setIsFullscreen(fs);
      if (!fs) {
        sendProctorEvent("FULLSCREEN_EXIT");
      }
    };

    const onContextMenu = (e: MouseEvent) => e.preventDefault();
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(e.key.toUpperCase())) ||
        (e.ctrlKey && e.key.toUpperCase() === "U")
      ) {
        e.preventDefault();
        sendProctorEvent("DEVTOOLS_ATTEMPT");
        setWarningBanner("Dastur kodini ko‘rish (DevTools) cheklangan va audit logga yozildi.");
      }
      if (e.key === "PrintScreen") {
        setBlurScreen(true);
        sendProctorEvent("SCREENSHOT_ATTEMPT");
        setTimeout(() => setBlurScreen(false), 2500);
      }
    };

    const onOffline = () => {
      setIsOffline(true);
      sendProctorEvent("OFFLINE_DETECTED");
    };
    const onOnline = () => {
      setIsOffline(false);
      sendProctorEvent("HEARTBEAT");
    };

    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    document.addEventListener("contextmenu", onContextMenu);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("offline", onOffline);
    window.addEventListener("online", onOnline);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      document.removeEventListener("contextmenu", onContextMenu);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
    };
  }, [examStarted, attempt?.status, sendProctorEvent]);

  const stopCamera = useCallback(() => {
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach((t) => t.stop());
      cameraStreamRef.current = null;
    }
  }, []);

  const requestCameraPermission = useCallback(async (): Promise<boolean> => {
    setCameraError(null);
    if (cameraStreamRef.current) {
      setCameraStatus("active");
      return true;
    }
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setCameraStatus("denied");
      setCameraError("Brauzeringiz kamerani qo‘llab-quvvatlamaydi yoki HTTPS ulanish kerak.");
      return false;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 320 }, height: { ideal: 240 }, facingMode: "user" },
        audio: false,
      });
      cameraStreamRef.current = stream;
      setCameraStatus("active");
      if (previewVideoRef.current) {
        previewVideoRef.current.srcObject = stream;
        previewVideoRef.current.play().catch(() => {});
      }
      if (examVideoRef.current) {
        examVideoRef.current.srcObject = stream;
        examVideoRef.current.play().catch(() => {});
      }
      return true;
    } catch {
      setCameraStatus("denied");
      setCameraError("Kameraga ruxsat berilmadi. Imtihon nazorati uchun brauzerda kamera ruxsatini yoqing.");
      sendProctorEvent("CAMERA_DENIED");
      return false;
    }
  }, [sendProctorEvent]);

  const captureAndSendSnapshot = useCallback(() => {
    const video = examVideoRef.current || previewVideoRef.current;
    if (!video || !cameraStreamRef.current || video.readyState < 2) return;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 320;
      canvas.height = 240;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.65);
      if (dataUrl.length < 140000) {
        sendProctorEvent("CAMERA_SNAPSHOT", { cameraSnapshot: dataUrl });
      }
    } catch {
      // Ignore transient capture errors
    }
  }, [sendProctorEvent]);

  // Attach active stream to mounted video elements & capture every 10s during exam
  useEffect(() => {
    const stream = cameraStreamRef.current;
    if (stream && previewVideoRef.current && previewVideoRef.current.srcObject !== stream) {
      previewVideoRef.current.srcObject = stream;
      previewVideoRef.current.play().catch(() => {});
    }
    if (stream && examVideoRef.current && examVideoRef.current.srcObject !== stream) {
      examVideoRef.current.srcObject = stream;
      examVideoRef.current.play().catch(() => {});
    }
  }, [examStarted, cameraStatus]);

  useEffect(() => {
    if (!examStarted || !attempt || attempt.status !== "IN_PROGRESS" || cameraStatus !== "active") {
      return;
    }
    const first = setTimeout(() => captureAndSendSnapshot(), 1500);
    const interval = setInterval(() => captureAndSendSnapshot(), 10000);
    return () => {
      clearTimeout(first);
      clearInterval(interval);
    };
  }, [examStarted, attempt?.status, cameraStatus, captureAndSendSnapshot]);

  useEffect(() => {
    if (attempt?.status === "COMPLETED") {
      stopCamera();
    }
    return () => stopCamera();
  }, [attempt?.status, stopCamera]);

  async function enterFullscreen() {
    if (cameraStatus !== "active") {
      await requestCameraPermission();
    }
    try {
      await document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } catch {
      setIsFullscreen(true); // Fallback for embedded iframes
    }
    setExamStarted(true);
  }

  async function handleLanguageSwitch(nextLang: "uz" | "ru" | "en") {
    setLang(nextLang);
    if (nextLang === "uz") return;
    const missing = scenarios.filter((s) => !s.translations?.[nextLang]).map((s) => s.id);
    if (missing.length === 0) return;

    setTranslating(true);
    try {
      // Progressive batch: first 10 scenarios immediately
      const res = await fetch("/api/v1/ai/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenarioIds: missing.slice(0, 10), targetLang: nextLang }),
      });
      if (res.ok) {
        const d = await res.json();
        setScenarios((prev) =>
          prev.map((s) =>
            d.translations[s.id]
              ? { ...s, translations: { ...s.translations, [nextLang]: d.translations[s.id] } }
              : s
          )
        );
      }
    } finally {
      setTranslating(false);
    }
  }

  async function submitAnswer(selectedIsPhishing: boolean) {
    if (!attempt || !scenarios[activeIdx]) return;
    setSubmitting(true);
    try {
      const sc = scenarios[activeIdx];
      const res = await fetch(`/api/v1/learning/attempts/${attempt.id}/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenarioId: sc.id,
          selectedIsPhishing,
          clickedRedFlag: selectedRedFlag,
          currentQuestionIdx: activeIdx,
        }),
      });
      const d = await res.json();
      if (res.ok) {
        setScenarios((prev) =>
          prev.map((item, idx) =>
            idx === activeIdx
              ? {
                  ...item,
                  answered: {
                    selectedIsPhishing,
                    clickedRedFlag: selectedRedFlag,
                    isCorrect: d.isCorrect,
                    earnedPoints: d.earnedPoints,
                    actualIsPhishing: d.actualIsPhishing,
                    explanation: d.explanation,
                    redFlags: d.redFlags || [],
                  },
                }
              : item
          )
        );
        setSelectedRedFlag(null);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function finishAttempt() {
    if (!attempt) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/v1/learning/attempts/${attempt.id}/complete`, {
        method: "POST",
      });
      const d = await res.json();
      if (res.ok) {
        stopCamera();
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        setFinalReport(d);
        setAttempt((prev) => (prev ? { ...prev, status: "COMPLETED", scorePercent: d.scorePercent } : prev));
      }
    } finally {
      setSubmitting(false);
    }
  }

  function formatTime(sec: number) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  if (!attempt || scenarios.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-slate-400">
        Simulyator tayyorlanmoqda...
      </div>
    );
  }

  // LOCKED Screen (3x Tab-Switch)
  if (attempt.status === "LOCKED") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="cyber-card max-w-lg border-rose-500/40 p-8 text-center">
          <Lock className="mx-auto h-12 w-12 text-rose-500" />
          <h1 className="mt-4 text-xl font-bold text-rose-400">Mashg‘ulot bloklandi</h1>
          <p className="mt-2 text-sm text-slate-400">
            Boshqa oynaga/tabga <strong>3 marta</strong> o‘tish qayd etilgani sababli test avtomatik to‘xtatildi. Davom ettirish uchun tashkilot administratoridan ruxsat so‘rang.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button onClick={() => window.location.reload()} className="cyber-btn-primary">
              Holatni qayta tekshirish
            </button>
            <Link href="/learning" className="cyber-btn-secondary">
              Kabinetga qaytish
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Pre-Start Rules & Fullscreen Gate
  if (!examStarted && attempt.status !== "COMPLETED") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-10">
        <div className="cyber-card max-w-xl p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">{campaignTitle}</h1>
              <p className="text-xs text-slate-400">
                {scenarios.length} ta vaziyat · {formatTime(attempt.remainingSeconds)} vaqt
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 rounded-xl bg-slate-50 p-4 text-xs dark:bg-[#0B1220]">
            <div className="font-bold text-cyan-500">Halol imtihon va xavfsizlik qoidalari:</div>
            <p>• Mashg‘ulot <strong>to‘liq ekran (Fullscreen)</strong> rejimida o‘tadi.</p>
            <p>• Boshqa tab yoki dasturga <strong>3 marta</strong> o‘tsangiz, test avtomatik bloklanadi (faqat Admin ruxsati bilan ochiladi).</p>
            <p>• Svet yoki internet uzilsa (forse-major), vaqtingiz avtomatik to‘xtatiladi va qayta ulanganda saqlangan joyidan davom etadi.</p>
            <p>• Har bir xabarda jo‘natuvchi manzili va havola ustiga sichqoncha olib borib tekshiring.</p>
            <p>• Halol imtihon nazorati uchun <strong>kamera ruxsati</strong> so‘raladi va imtihon davomida nazorat kadrlari admin kuzatuviga yuboriladi.</p>
          </div>

          <div className="mt-4 rounded-xl border border-cyan-500/25 bg-[#081326] p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Camera className="h-4 w-4 text-cyan-400" />
                <span>Kamera nazorati</span>
              </div>
              {cameraStatus === "active" ? (
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                  ● Kamera faol
                </span>
              ) : (
                <button
                  type="button"
                  onClick={requestCameraPermission}
                  className="rounded-lg bg-cyan-500/20 px-3 py-1.5 text-[11px] font-bold text-cyan-300 hover:bg-cyan-500 hover:text-slate-950"
                >
                  Kameraga ruxsat berish
                </button>
              )}
            </div>
            {cameraStatus === "active" && (
              <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-black">
                <video
                  ref={previewVideoRef}
                  muted
                  playsInline
                  autoPlay
                  className="h-40 w-full object-cover"
                />
              </div>
            )}
            {cameraError && (
              <p className="mt-2 flex items-center gap-1.5 text-[11px] text-amber-300">
                <VideoOff className="h-3.5 w-3.5 shrink-0" />
                {cameraError}
              </p>
            )}
          </div>

          <div className="mt-6 flex gap-3">
            <Link href="/learning" className="cyber-btn-secondary">
              Orqaga
            </Link>
            <button onClick={enterFullscreen} className="cyber-btn-primary flex-1 py-3">
              <Maximize2 className="h-4 w-4" /> To‘liq ekranda boshlash
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Final Result & AI Coach Screen
  if (finalReport || attempt.status === "COMPLETED") {
    const score = finalReport?.scorePercent ?? attempt.scorePercent;
    const cert = finalReport?.certificateCode ?? attempt.certificateCode;
    const coach = finalReport?.aiCoachSummary ?? attempt.aiCoachSummary;

    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="cyber-card p-8">
          <div className="text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-cyan-500">
              Shaxsiy yakuniy natija
            </div>
            <div className="mt-2 text-5xl font-extrabold text-cyan-400">{score}%</div>
            <p className="mt-2 text-sm text-slate-400">{campaignTitle}</p>
          </div>

          {finalReport && (
            <div className="mt-8 space-y-3">
              <h2 className="text-sm font-bold">Mavzular bo‘yicha shaxsiy tahlil</h2>
              {finalReport.topicBreakdown.map((t) => (
                <div
                  key={t.topic}
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-3.5 dark:border-[#1E2D45]"
                >
                  <div>
                    <div className="text-sm font-semibold">{t.topic}</div>
                    <div className="text-xs text-slate-400">
                      {t.correct} / {t.total} to‘g‘ri javob
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      t.accuracy < 70
                        ? "bg-rose-500/15 text-rose-400"
                        : t.accuracy < 85
                        ? "bg-amber-500/15 text-amber-400"
                        : "bg-emerald-500/15 text-emerald-400"
                    }`}
                  >
                    {t.accuracy}% {t.accuracy < 70 ? "· Qayta ko‘rib chiqing" : ""}
                  </span>
                </div>
              ))}
            </div>
          )}

          {coach && (
            <div className="mt-6 rounded-xl border border-violet-500/30 bg-violet-500/10 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-violet-400">
                <Sparkles className="h-4 w-4" /> AI Shaxsiy Kiber-Murabbiy
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{coach}</p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/learning" className="cyber-btn-secondary">
              Kabinetga qaytish
            </Link>
            {cert && (
              <Link href={`/verify/${cert}`} target="_blank" className="cyber-btn-primary">
                <Award className="h-4 w-4" /> Rasmiy QR Sertifikatni ochish
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  const current = scenarios[activeIdx];
  const tr = lang !== "uz" ? current.translations?.[lang] : undefined;
  const displayTitle = tr?.title || current.title;
  const displaySubject = tr?.subject || current.subject;
  const displayBody = tr?.body || current.body;
  const displayLinkText = tr?.linkText || current.linkText;
  const answeredCount = scenarios.filter((s) => s.answered).length;
  const allAnswered = answeredCount === scenarios.length;

  return (
    <div
      className={`exam-protected relative min-h-screen bg-[#0B1220] text-slate-100 ${
        blurScreen ? "blur-lg" : ""
      }`}
    >
      {/* Dynamic Diagonal Watermark (Email + IP) */}
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden opacity-[0.045]">
        <div className="grid h-full w-full -rotate-12 grid-cols-3 gap-16 p-10 text-sm font-bold">
          {Array.from({ length: 9 }).map((_, idx) => (
            <div key={idx} className="whitespace-nowrap">
              {userEmail} · {attempt.ipAddress}
            </div>
          ))}
        </div>
      </div>

      {/* Esc / Fullscreen Exit Blocking Overlay */}
      {!isFullscreen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur">
          <div className="cyber-card max-w-md border-amber-500/40 p-7 text-center">
            <AlertTriangle className="mx-auto h-10 w-10 text-amber-400" />
            <h2 className="mt-3 text-lg font-bold">To‘liq ekran rejimi talab etiladi</h2>
            <p className="mt-2 text-xs text-slate-400">
              Esc bosilib ekran kichraydi. Testni davom ettirish uchun to‘liq ekranga qayting.
            </p>
            <button onClick={enterFullscreen} className="cyber-btn-primary mt-5 w-full">
              <Maximize2 className="h-4 w-4" /> To‘liq ekranga qaytish
            </button>
          </div>
        </div>
      )}

      {/* Force-Majeure Offline Banner */}
      {isOffline && (
        <div className="fixed inset-x-0 top-0 z-50 flex items-center justify-center gap-2 bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950">
          <WifiOff className="h-4 w-4" />
          Aloqa uzildi (Forse-major): Vaqtingiz {formatTime(attempt.remainingSeconds)} da to‘xtatildi. Internet qaytishi bilan davom etadi!
        </div>
      )}

      {/* Top Exam Bar */}
      <header className="relative z-20 border-b border-[#1E2D45] bg-[#111C2E] px-4 py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-cyan-400" />
            <div>
              <div className="text-sm font-bold">{campaignTitle}</div>
              <div className="text-[11px] text-slate-400">
                Bajarildi: {answeredCount} / {scenarios.length} · Tab ogohlantirish: {attempt.tabSwitchCount}/3
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* AI Language Switcher */}
            <div className="flex items-center gap-1 rounded-xl border border-[#243550] bg-[#0B1220] p-1 text-xs">
              <Globe className="ml-1.5 h-3.5 w-3.5 text-cyan-400" />
              {(["uz", "ru", "en"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => handleLanguageSwitch(l)}
                  className={`rounded-lg px-2 py-1 font-semibold uppercase ${
                    lang === l ? "bg-cyan-500 text-slate-950" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {l}
                </button>
              ))}
              {translating && <span className="px-1.5 text-[10px] text-cyan-400">AI...</span>}
            </div>

            <div className="flex items-center gap-1.5 rounded-xl bg-[#0B1220] px-3 py-1.5 font-mono text-sm font-bold text-cyan-400 ring-1 ring-[#243550]">
              <Clock className="h-4 w-4" /> {formatTime(attempt.remainingSeconds)}
            </div>

            {allAnswered && (
              <button onClick={finishAttempt} disabled={submitting} className="cyber-btn-primary">
                Testni yakunlash
              </button>
            )}
          </div>
        </div>
      </header>

      {warningBanner && (
        <div className="relative z-20 bg-rose-500/20 px-4 py-2 text-center text-xs font-semibold text-rose-300">
          {warningBanner}
        </div>
      )}

      {/* Main Split-Pane Multi-Channel Inbox Simulator */}
      <main className="relative z-20 mx-auto grid max-w-7xl gap-5 px-4 py-6 lg:grid-cols-12">
        {/* Left Inbox List */}
        <aside className="space-y-2 lg:col-span-4">
          {scenarios.map((s, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={s.id}
                onClick={() => {
                  setActiveIdx(idx);
                  setSelectedRedFlag(null);
                }}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  isActive
                    ? "border-cyan-500 bg-[#162338]"
                    : "border-[#1E2D45] bg-[#111C2E] hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-400">
                    {s.channel === "EMAIL" ? (
                      <Mail className="h-3.5 w-3.5" />
                    ) : s.channel === "TELEGRAM" ? (
                      <Send className="h-3.5 w-3.5" />
                    ) : (
                      <MessageSquare className="h-3.5 w-3.5" />
                    )}
                    {s.channel}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        s.difficulty === "HARD"
                          ? "bg-rose-500/20 text-rose-400"
                          : s.difficulty === "MEDIUM"
                          ? "bg-amber-500/20 text-amber-400"
                          : "bg-emerald-500/20 text-emerald-400"
                      }`}
                    >
                      {s.difficulty === "HARD" ? "Qiyin · 3b" : s.difficulty === "MEDIUM" ? "O‘rta · 2b" : "Oson · 1b"}
                    </span>
                    {s.answered &&
                      (s.answered.isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-400" />
                      ))}
                  </div>
                </div>
                <div className="mt-1.5 truncate text-sm font-semibold">{s.senderName}</div>
                <div className="truncate text-xs text-slate-400">{s.title}</div>
              </button>
            );
          })}
        </aside>

        {/* Right Realistic Message Viewer */}
        <section className="cyber-card flex flex-col justify-between p-6 lg:col-span-8">
          <div>
            {/* Channel Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2D45] pb-4">
              <div>
                <span className="rounded-md bg-violet-500/15 px-2.5 py-0.5 text-xs font-semibold text-violet-300">
                  Mavzu: {current.topicNameUz}
                </span>
                <h2 className="mt-2 text-lg font-bold">{displaySubject}</h2>
              </div>
              <span className="text-xs text-slate-400">
                Vaziyat #{activeIdx + 1} / {scenarios.length}
              </span>
            </div>

            {/* Sender Metadata (Clickable Red-Flag Hotspot!) */}
            <div
              onClick={() => !current.answered && setSelectedRedFlag("sender")}
              className={`mt-4 cursor-pointer rounded-xl border p-4 transition ${
                selectedRedFlag === "sender"
                  ? "border-rose-500 bg-rose-500/10"
                  : "border-[#1E2D45] bg-[#0B1220] hover:border-cyan-500/50"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-bold">{current.senderName}</div>
                  <div className="font-mono text-xs text-cyan-400">&lt;{current.senderEmail}&gt;</div>
                  {current.replyTo && (
                    <div className="mt-0.5 font-mono text-[11px] text-amber-400">
                      Reply-To: {current.replyTo}
                    </div>
                  )}
                </div>
                {!current.answered && (
                  <span className="text-[10px] text-slate-500">
                    {selectedRedFlag === "sender" ? "✓ Shubhali belgi tanlandi" : "Tekshirish uchun bosing"}
                  </span>
                )}
              </div>
            </div>

            {/* Message Body */}
            <div
              onClick={() => !current.answered && setSelectedRedFlag("urgency")}
              className={`mt-4 rounded-xl border p-5 text-sm leading-relaxed ${
                selectedRedFlag === "urgency"
                  ? "border-rose-500 bg-rose-500/10"
                  : "border-[#1E2D45] bg-[#0B1220]"
              }`}
            >
              {current.imageData && (
                <div className="mb-4 overflow-hidden rounded-xl border border-[#3A506B]/60 bg-white/5 p-2">
                  <img src={current.imageData} alt={current.title} className="max-h-96 w-full object-contain rounded-lg" />
                </div>
              )}
              <p className="whitespace-pre-line text-slate-200">{displayBody}</p>

              {/* Hover-to-Inspect Link */}
              {displayLinkText && current.hiddenUrl && (
                <div className="mt-5">
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredUrl(current.hiddenUrl || null)}
                    onMouseLeave={() => setHoveredUrl(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!current.answered) setSelectedRedFlag("link");
                    }}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                      selectedRedFlag === "link"
                        ? "bg-rose-500 text-white"
                        : "bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/40 hover:bg-cyan-500/30"
                    }`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> {displayLinkText}
                  </button>
                  {hoveredUrl && (
                    <div className="mt-2 rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-[11px] text-amber-300 ring-1 ring-amber-500/30">
                      Yashirin manzil (Hover-to-Inspect): {hoveredUrl}
                    </div>
                  )}
                </div>
              )}

              {/* Attachment Hotspot */}
              {current.attachmentName && (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!current.answered) setSelectedRedFlag("attachment");
                  }}
                  className={`mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium ${
                    selectedRedFlag === "attachment"
                      ? "border-rose-500 bg-rose-500/15 text-rose-300"
                      : "border-[#243550] bg-[#111C2E] text-slate-300"
                  }`}
                >
                  <Paperclip className="h-4 w-4 text-cyan-400" />
                  {current.attachmentName}
                </div>
              )}
            </div>
          </div>

          {/* Decision Buttons OR Instant Red-Flag Recap */}
          <div className="mt-6 border-t border-[#1E2D45] pt-5">
            {!current.answered ? (
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span>Sizningcha, bu qanday xabar?</span>
                  {selectedRedFlag && (
                    <span className="text-rose-400">
                      Belgilangan shubhali qism: <strong>{selectedRedFlag}</strong>
                    </span>
                  )}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    disabled={submitting}
                    onClick={() => submitAnswer(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500/15 py-3 text-sm font-bold text-emerald-400 ring-1 ring-emerald-500/40 transition hover:bg-emerald-500 hover:text-slate-950"
                  >
                    <ShieldCheck className="h-4 w-4" /> Xavfsiz (Safe)
                  </button>
                  <button
                    disabled={submitting}
                    onClick={() => submitAnswer(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500/15 py-3 text-sm font-bold text-rose-400 ring-1 ring-rose-500/40 transition hover:bg-rose-500 hover:text-white"
                  >
                    <ShieldAlert className="h-4 w-4" /> Shubhali (Phishing)
                  </button>
                </div>
              </div>
            ) : (
              <div
                className={`rounded-xl border p-4 ${
                  current.answered.isCorrect
                    ? "border-emerald-500/40 bg-emerald-500/10"
                    : "border-rose-500/40 bg-rose-500/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {current.answered.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                        <span className="text-emerald-400">
                          To‘g‘ri javob! (+{current.answered.earnedPoints} ball)
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5 text-rose-400" />
                        <span className="text-rose-400">
                          Noto‘g‘ri — bu aslida{" "}
                          {current.answered.actualIsPhishing ? "SHUBHALI (Phishing)" : "XAVFSIZ"} xabar edi
                        </span>
                      </>
                    )}
                  </div>
                  {activeIdx < scenarios.length - 1 ? (
                    <button
                      onClick={() => setActiveIdx((i) => i + 1)}
                      className="cyber-btn-primary px-3 py-1.5 text-xs"
                    >
                      Keyingi vaziyat →
                    </button>
                  ) : (
                    allAnswered && (
                      <button onClick={finishAttempt} className="cyber-btn-primary px-3 py-1.5 text-xs">
                        Yakuniy natijani olish
                      </button>
                    )
                  )}
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-200">
                  {tr?.explanation || current.answered.explanation}
                </p>

                {current.answered.redFlags.length > 0 && (
                  <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs text-slate-300">
                    {(tr?.redFlags || current.answered.redFlags).map((rf, i) => (
                      <li key={i}>{rf}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      {examStarted && attempt.status === "IN_PROGRESS" && (
        <div
          className={`fixed bottom-3 left-3 z-40 overflow-hidden border border-cyan-400/40 bg-[#071326]/90 shadow-xl backdrop-blur-xl transition-all duration-200 ${
            cameraExpanded ? "rounded-2xl w-32 sm:w-36" : "rounded-full"
          }`}
        >
          {cameraExpanded && (
            <div className="flex items-center justify-between gap-1.5 border-b border-white/10 px-2.5 py-1 text-[10px] font-bold">
              <span className="flex items-center gap-1 text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {cameraStatus === "active" ? "Kamera faol" : "O‘chiq"}
              </span>
              <button
                type="button"
                onClick={() => setCameraExpanded(false)}
                className="text-[10px] text-slate-400 hover:text-white"
                aria-label="Kichraytirish"
              >
                ✕
              </button>
            </div>
          )}

          {cameraStatus === "active" ? (
            <button
              type="button"
              onClick={() => setCameraExpanded((v) => !v)}
              title={cameraExpanded ? "Kichraytirish" : "Kamera faol — kattalashtirish"}
              className="relative block"
            >
              <video
                ref={examVideoRef}
                muted
                playsInline
                autoPlay
                className={`object-cover bg-black transition-all duration-200 ${
                  cameraExpanded ? "h-20 w-32 sm:h-24 sm:w-36" : "h-11 w-11 sm:h-12 sm:w-12 rounded-full"
                }`}
              />
              {!cameraExpanded && (
                <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border border-[#071326] bg-emerald-400 animate-pulse" />
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={requestCameraPermission}
              className="flex h-10 items-center gap-1.5 px-3 text-[10px] font-semibold text-cyan-300"
            >
              <VideoOff className="h-3.5 w-3.5" />
              <span>Yoqish</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
