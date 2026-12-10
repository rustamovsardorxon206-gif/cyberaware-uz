"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, Loader2, Send, Sparkles, X } from "lucide-react";

interface Msg {
  role: "user" | "assistant";
  content: string;
  provider?: string;
}

const QUICK_PROMPTS = [
  "Phishing xatni qanday aniqlayman?",
  "Telegram firibgarlikdan qanday himoyalanaman?",
  "Kuchli parol va 2FA qanday sozlanadi?",
];

export function AiAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Salom! Men CyberAware UZ AI yordamchisiman. Phishing, Telegram/SMS firibgarlik yoki parol xavfsizligi bo‘yicha istalgan savolingizni bering.",
    },
  ]);

  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function sendQuestion(text: string) {
    const q = text.trim();
    if (!q || loading) return;

    const history = messages.slice(-6).map((m) => ({ role: m.role, content: m.content }));
    setMessages((prev) => [...prev, { role: "user", content: q }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/v1/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, history }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || data.error || "Javob olishda xatolik yuz berdi.",
          provider: data.provider,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Server bilan bog‘lanishda xatolik yuz berdi. Qayta urinib ko‘ring.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendQuestion(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 flex h-[470px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-cyan-300/30 bg-[#071326]/95 shadow-[0_20px_70px_rgba(0,0,0,.6)] backdrop-blur-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0A1A33] px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-300/15 text-cyan-300">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-white">CyberAware AI Yordamchi</p>
                <p className="text-[10px] text-emerald-300">● Kiberxavfsizlik maslahatchisi</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              aria-label="Yopish"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-xs leading-5 ${
                    m.role === "user"
                      ? "bg-cyan-300 font-semibold text-[#04101E]"
                      : "border border-white/10 bg-[#0B1B33] text-slate-200"
                  }`}
                >
                  {m.content}
                </div>
                {m.provider && (
                  <span className="mt-1 px-1 text-[10px] text-slate-500">
                    {m.provider}
                  </span>
                )}
              </div>
            ))}
            {loading && (
              <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0B1B33] px-3.5 py-2 text-xs text-cyan-300">
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Javob yozilmoqda...
              </div>
            )}
          </div>

          {messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-white/5 px-3 py-2">
              {QUICK_PROMPTS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => sendQuestion(p)}
                  className="rounded-full border border-cyan-300/20 bg-cyan-300/5 px-2.5 py-1 text-[10px] font-medium text-cyan-200 hover:bg-cyan-300/15"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-[#050D1B] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Savolingizni yozing..."
              className="flex-1 rounded-xl border border-white/10 bg-[#09172A] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-300/50 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-300 text-[#04101E] transition hover:bg-cyan-200 disabled:opacity-50"
              aria-label="Yuborish"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="group inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-[#07152B] px-4 py-3 text-xs font-extrabold text-white shadow-[0_0_30px_rgba(34,211,238,.28)] transition hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-[#0B1E3B]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-300 text-[#04101E]">
          <Sparkles className="h-4 w-4" />
        </span>
        <span>AI Yordamchi</span>
      </button>
    </div>
  );
}
