"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, Mail, Lock, KeyRound, ArrowLeft, CheckCircle2 } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function EmployeeLoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="mb-6 flex w-full max-w-md items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-cyan-500">
          <ArrowLeft className="h-4 w-4" />
          Bosh sahifa
        </Link>
        <ThemeToggle />
      </div>

      <div className="cyber-card w-full max-w-md p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">
              {mode === "login" ? "Xodim kabinetiga kirish" : "Parolni tiklash"}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {mode === "login"
                ? "Tashkilotingiz kiberxavfsizlik portaliga kiring"
                : "Elektron pochtangizga 6 xonali kod yuboriladi"}
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-400">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-400">
            <div className="flex items-center gap-1.5 font-semibold">
              <CheckCircle2 className="h-4 w-4" /> {success}
            </div>
            {devCode && (
              <div className="mt-1.5 font-mono text-sm text-cyan-300">
                Demo OTP kodi: <strong>{devCode}</strong>
              </div>
            )}
          </div>
        )}

        {mode === "login" ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-500 dark:text-slate-400">
                Elektron pochta
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ism@tashkilot.uz"
                  className="cyber-input pl-9"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Parol</label>
                <button
                  type="button"
                  onClick={() => {
                    setMode("forgot");
                    setError(null);
                  }}
                  className="text-xs font-medium text-cyan-500 hover:underline"
                >
                  Parolni unutdingizmi?
                </button>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="cyber-input pl-9"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="cyber-btn-primary w-full py-3">
              {loading ? "Tekshirilmoqda..." : "Kirish"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-500 dark:text-slate-400">
                Ro‘yxatdan o‘tgan elektron pochtangiz
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ism@tashkilot.uz"
                  className="cyber-input"
                />
                <button
                  type="button"
                  disabled={loading || !email}
                  onClick={handleSendResetOtp}
                  className="cyber-btn-secondary shrink-0 px-3 text-xs"
                >
                  Kod yuborish
                </button>
              </div>
            </div>

            {otpSent && (
              <>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-500 dark:text-slate-400">
                    6 xonali tasdiqlash kodi
                  </label>
                  <div className="relative">
                    <KeyRound className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      maxLength={6}
                      required
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                      placeholder="123456"
                      className="cyber-input pl-9 tracking-widest"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-500 dark:text-slate-400">
                    Yangi parol (kamida 8 belgi)
                  </label>
                  <input
                    type="password"
                    minLength={8}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Yangi kuchli parol"
                    className="cyber-input"
                  />
                </div>
                <button type="submit" disabled={loading} className="cyber-btn-primary w-full py-3">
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
              className="w-full text-center text-xs text-slate-500 hover:text-cyan-500"
            >
              Kirish oynasiga qaytish
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
