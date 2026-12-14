"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Eye, EyeOff } from "lucide-react";

export default function EmployeeLoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [devCode, setDevCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Kirishda xatolik");
      } else {
        router.push("/learning");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleSendResetOtp() {
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      const res = await fetch("/api/v1/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, purpose: "RESET_PASSWORD" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Kod yuborib bo‘lmadi");
      } else {
        setOtpSent(true);
        setSuccess(data.message);
        if (data.devCode) setDevCode(data.devCode);
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/v1/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otpCode, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Parolni tiklab bo‘lmadi");
      } else {
        setSuccess("Parol muvaffaqiyatli yangilandi! Endi yangi parol bilan kiring.");
        setMode("login");
        setOtpSent(false);
        setOtpCode("");
        setNewPassword("");
        setDevCode(null);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#090C12] px-4 py-10 text-slate-100"
      style={{
        backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      {/* Top Spotlight + Shield */}
      <div className="relative mb-6 flex flex-col items-center">
        <div className="h-1 w-14 rounded-full bg-cyan-200 shadow-[0_0_24px_6px_rgba(34,211,238,0.65)]" />
        <div
          className="pointer-events-none -mt-0.5 h-16 w-36"
          style={{
            background: "linear-gradient(180deg, rgba(34,211,238,0.35) 0%, rgba(34,211,238,0) 100%)",
            clipPath: "polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)",
          }}
        />
        <div className="-mt-11 flex h-14 w-14 overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#0a1220] shadow-[0_0_25px_rgba(34,211,238,0.35)]">
          <img src="/logo.jpg" alt="CyberAware UZ" className="h-full w-full object-cover" />
        </div>
      </div>

      {/* Glassmorphism Card */}
      <div className="relative w-full max-w-[400px] overflow-hidden rounded-[32px] border border-white/15 bg-[#121622]/85 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
        <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -right-14 h-48 w-48 rounded-full bg-violet-500/30 blur-3xl" />

        <div className="relative z-10">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-white">
              {mode === "login" ? "Xush kelibsiz" : "Parolni tiklash"}
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              {mode === "login"
                ? "Tashkilot xodim kabinetiga kiring"
                : "Elektron pochtangizga 6 xonali kod yuboriladi"}
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-2xl border border-rose-500/40 bg-rose-500/15 px-4 py-2.5 text-center text-xs text-rose-300">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-xs text-emerald-300">
              <div className="flex items-center justify-center gap-1.5 font-semibold">
                <CheckCircle2 className="h-4 w-4" /> {success}
              </div>
              {devCode && (
                <div className="mt-1.5 text-center font-mono text-sm text-cyan-300">
                  Demo OTP kodi: <strong>{devCode}</strong>
                </div>
              )}
            </div>
          )}

          {mode === "login" ? (
            <form onSubmit={handleLogin} className="space-y-3.5">
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ism@tashkilot.uz"
                className="glass-pill-input"
              />

              <div className="relative flex items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Parolingiz"
                  className="glass-pill-input pr-24"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Parolni yashirish" : "Parolni ko‘rish"}
                  className="absolute right-13 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:text-cyan-300"
                  style={{ right: "3.15rem" }}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  aria-label="Kirish"
                  className="absolute right-1.5 flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:bg-cyan-400 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                </button>
              </div>

              <div className="flex items-center justify-between pt-1 text-xs">
                <Link href="/" className="inline-flex items-center gap-1 text-slate-400 hover:text-white">
                  <ArrowLeft className="h-3.5 w-3.5" /> Bosh sahifa
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMode("forgot");
                    setError(null);
                  }}
                  className="text-slate-400 hover:text-cyan-400"
                >
                  Parolni unutdingizmi?
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleResetPassword} className="space-y-3.5">
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ism@tashkilot.uz"
                  className="glass-pill-input"
                />
                <button
                  type="button"
                  disabled={loading || !email}
                  onClick={handleSendResetOtp}
                  className="shrink-0 rounded-full border border-white/15 bg-white/10 px-4 text-xs font-semibold text-white hover:bg-white/15 disabled:opacity-50"
                >
                  Kod yuborish
                </button>
              </div>

              {otpSent && (
                <>
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                    placeholder="6 xonali kod (123456)"
                    className="glass-pill-input text-center tracking-widest"
                  />
                  <div className="relative flex items-center">
                    <input
                      type={showNewPassword ? "text" : "password"}
                      minLength={8}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Yangi parol (kamida 8 belgi)"
                      className="glass-pill-input pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((v) => !v)}
                      aria-label={showNewPassword ? "Parolni yashirish" : "Parolni ko‘rish"}
                      className="absolute right-3 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:text-cyan-300"
                    >
                      {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <button type="submit" disabled={loading} className="cyber-btn-primary w-full rounded-full py-3">
                    {loading ? "Saqlanmoqda..." : "Parolni yangilash"}
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError(null);
                }}
                className="w-full pt-1 text-center text-xs text-slate-400 hover:text-white"
              >
                ← Kirish oynasiga qaytish
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="mt-5 text-xs text-slate-500">
        Taklif havolangiz bormi?{" "}
        <Link href="/invite/yangi-xodimlar-2026" className="font-semibold text-cyan-400 hover:underline">
          Ro‘yxatdan o‘tish
        </Link>
      </div>
    </div>
  );
}
