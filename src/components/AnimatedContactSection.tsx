"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";

const DIRECT_CHANNELS = [
  {
    label: "Telegram",
    value: "@censuzb",
    href: "https://t.me/censuzb",
    icon: Send,
    accent: "from-cyan-400/20 to-sky-500/10 border-cyan-300/25 text-cyan-300",
  },
  {
    label: "Email",
    value: "rustamovsardorxon206@gmail.com",
    href: "mailto:rustamovsardorxon206@gmail.com",
    icon: Mail,
    accent: "from-sky-400/20 to-indigo-500/10 border-sky-300/25 text-sky-300",
  },
  {
    label: "Telefon",
    value: "+998 94 256 86 33",
    href: "tel:+998942568633",
    icon: Phone,
    accent: "from-emerald-400/20 to-teal-500/10 border-emerald-300/25 text-emerald-300",
  },
  {
    label: "Portfolio CMS",
    value: "sardor-cms.vercel.app",
    href: "https://sardor-cms.vercel.app",
    icon: Globe,
    accent: "from-violet-400/20 to-cyan-500/10 border-violet-300/25 text-violet-300",
  },
];

export function AnimatedContactSection() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSent(false);
    setLoading(true);
    try {
      const res = await fetch("/api/v1/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Xatolik yuz berdi.");
      } else {
        setSent(true);
        setName("");
        setContact("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setError("Server bilan bog‘lanishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-cyan-300/20 bg-[#081528]/90 p-6 shadow-[0_20px_80px_rgba(0,0,0,.45)] sm:p-10">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl animate-pulse" />

      <div className="relative grid gap-8 lg:grid-cols-[0.95fr_1.15fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-cyan-200">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" /> Aloqa va hamkorlik
          </span>
          <h2 className="mt-4 text-2xl font-black text-white sm:text-3xl">
            Xabar <span className="text-cyan-300">qoldiring</span>
          </h2>
          <p className="mt-2.5 text-sm leading-6 text-slate-400">
            Loyiha, kiberxavfsizlik, hamkorlik yoki takliflaringiz bo‘lsa, quyidagi shakl
            orqali xabar yuboring yoki to‘g‘ridan-to‘g‘ri bog‘laning.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {DIRECT_CHANNELS.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.label}
                  href={ch.href}
                  target={ch.href.startsWith("http") ? "_blank" : undefined}
                  rel={ch.href.startsWith("http") ? "noreferrer" : undefined}
                  className={`group flex items-center justify-between rounded-2xl border bg-gradient-to-r p-3.5 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(34,211,238,.12)] ${ch.accent}`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#050D1B]/80">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {ch.label}
                      </p>
                      <p className="truncate text-xs font-bold text-white">{ch.value}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-200" />
                </a>
              );
            })}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative rounded-2xl border border-white/10 bg-[#050D1B]/90 p-5 sm:p-7"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <MessageSquare className="h-4 w-4 text-cyan-300" />
            Tezkor xabar yuborish
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold text-slate-400">
                Ismingiz
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ism familiya"
                className="w-full rounded-xl border border-white/10 bg-[#09172A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:border-cyan-300/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold text-slate-400">
                Telegram yoki Email
              </label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="@username yoki email"
                className="w-full rounded-xl border border-white/10 bg-[#09172A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:border-cyan-300/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-[11px] font-semibold text-slate-400">
              Mavzu (ixtiyoriy)
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Masalan: Hamkorlik yoki savol"
              className="w-full rounded-xl border border-white/10 bg-[#09172A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:border-cyan-300/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
            />
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-[11px] font-semibold text-slate-400">
              Xabaringiz
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Xabaringizni shu yerga yozing..."
              className="w-full resize-none rounded-xl border border-white/10 bg-[#09172A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:border-cyan-300/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
            />
          </div>

          {error && (
            <p className="mt-3 rounded-xl border border-rose-300/30 bg-rose-400/10 px-3.5 py-2 text-xs text-rose-200">
              {error}
            </p>
          )}

          {sent && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-300/30 bg-emerald-400/10 px-3.5 py-2.5 text-xs font-semibold text-emerald-200">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
              Xabaringiz qabul qilindi! Tez orada javob beraman.
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-xs font-extrabold text-[#04101E] shadow-[0_0_25px_rgba(34,211,238,.25)] transition hover:-translate-y-0.5 hover:bg-cyan-200 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Yuborilmoqda...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" /> Xabar yuborish
                </>
              )}
            </button>

            <a
              href="https://t.me/censuzb"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/10"
            >
              Telegram’da yozish <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
