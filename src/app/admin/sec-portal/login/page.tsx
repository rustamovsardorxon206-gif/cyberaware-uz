"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Eye, EyeOff } from "lucide-react";

export default function HiddenAdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/v1/auth/admin-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const d = await res.json();
      if (!res.ok) {
        setError(d.error || "Ruxsat berilmadi");
      } else {
        router.push("/admin/sec-portal");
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
      {/* Top Spotlight + Shield Icon */}
      <div className="relative mb-6 flex flex-col items-center">
        <div className="h-1 w-14 rounded-full bg-cyan-200 shadow-[0_0_24px_6px_rgba(34,211,238,0.65)]" />
        <div
          className="pointer-events-none h-16 w-36 -mt-0.5"
          style={{
            background: "linear-gradient(180deg, rgba(34,211,238,0.35) 0%, rgba(34,211,238,0) 100%)",
            clipPath: "polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)",
          }}
        />
        <div className="-mt-11 flex h-14 w-14 overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#0a1220] shadow-[0_0_25px_rgba(34,211,238,0.35)]">
          <img src="/logo.jpg" alt="CyberAware UZ" className="h-full w-full object-cover" />
        </div>
      </div>

      {/* Glassmorphism Aurora Card */}
      <div className="relative w-full max-w-[390px] overflow-hidden rounded-[32px] border border-white/15 bg-[#121622]/85 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
        {/* Corner Aurora Glows */}
        <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-rose-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-14 -top-10 h-44 w-44 rounded-full bg-cyan-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -right-12 h-48 w-48 rounded-full bg-violet-500/30 blur-3xl" />

        <div className="relative z-10">
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-white">Xush kelibsiz</h1>
            <p className="mt-1 text-xs text-slate-400">Command Center hisobingizga kiring</p>
          </div>

          {error && (
            <div className="mb-4 rounded-2xl border border-rose-500/40 bg-rose-500/15 px-4 py-2.5 text-center text-xs text-rose-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@cyberlearn.uz"
              className="glass-pill-input"
            />

            <div className="relative flex items-center">
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Parolni kiriting"
                className="glass-pill-input pr-24"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Parolni yashirish" : "Parolni ko‘rish"}
                className="absolute flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:text-cyan-300"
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
          </form>
        </div>
      </div>

      {/* Bottom Security Badge */}
      <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 backdrop-blur-md">
        <div className="flex h-9 w-9 overflow-hidden rounded-xl border border-cyan-400/30 bg-[#0a1220]">
          <img src="/logo.jpg" alt="CyberAware UZ" className="h-full w-full object-cover" />
        </div>
        <div className="text-left">
          <div className="text-xs font-semibold text-white">CyberLearn P25 Portal</div>
          <div className="text-[11px] text-slate-400">Himoyalangan boshqaruv markazi</div>
        </div>
      </div>
    </div>
  );
}
