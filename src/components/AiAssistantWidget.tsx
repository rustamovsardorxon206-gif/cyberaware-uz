"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, Loader2, Send, Sparkles, X } from "lucide-react";

interface Msg {
  role: "user" | "assistant";
  content: string;
  provider?: string;
}

const QUICK_PROMPTS = [
  "Platforma haqida qisqacha",
  "Phishing xatni qanday aniqlayman?",
  "Telegram firibgarlikdan qanday himoyalanaman?",
];

export function AiAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Salom! Men CyberAware UZ AI yordamchisiman. O‘zbek, rus yoki ingliz tilida kiberxavfsizlik yoki platforma bo‘yicha istalgan savolingizni bering.",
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
        <div className="mb-3 flex h-[470px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl backdrop-blur-2xl dark:border-storm-700/80 dark:bg-storm-900/95">
          <div className="flex items-center justify-between border-b border-line bg-surface-2/60 px-4 py-3.5 dark:border-storm-700/70 dark:bg-storm-950/75">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-ink">CyberAware AI Yordamchi</p>
                <p className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                  ● UZ · RU · EN · Online
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 text-ink-muted transition hover:bg-surface-2 hover:text-ink dark:hover:bg-storm-800 dark:hover:text-storm-100"
              aria-label="Yopish"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-canvas/50 p-4 dark:bg-storm-950/40">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-xs leading-5 ${
                    m.role === "user"
                      ? "bg-sky-600 font-semibold text-white dark:bg-cyan-300 dark:text-storm-950"
                      : "border border-line bg-surface text-ink dark:border-storm-700/70 dark:bg-storm-900 dark:text-storm-100"
                  }`}
                >
                  {m.content}
                </div>
                {m.provider && (
                  <span className="mt-1 px-1 text-[10px] text-ink-muted">{m.provider}</span>
                )}
              </div>
            ))}
            {loading && (
              <div className="inline-flex items-center gap-2 rounded-2xl border border-line bg-surface px-3.5 py-2 text-xs text-sky-700 dark:border-storm-700 dark:bg-storm-900 dark:text-cyan-300">
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Javob yozilmoqda...
              </div>
            )}
          </div>

          {messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-line/70 bg-surface px-3 py-2 dark:border-storm-700/60 dark:bg-storm-900">
              {QUICK_PROMPTS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => sendQuestion(p)}
                  className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-[10px] font-semibold text-sky-800 transition hover:bg-sky-100 dark:border-cyan-400/25 dark:bg-storm-800 dark:text-cyan-200 dark:hover:bg-storm-700"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-line bg-surface p-3 dark:border-storm-700/70 dark:bg-storm-950"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Savolingizni yozing..."
              className="flex-1 rounded-xl border border-line bg-canvas px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-sky-500 focus:outline-none dark:border-storm-700 dark:bg-storm-900 dark:text-storm-100 dark:focus:border-cyan-400"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600 text-white transition hover:bg-sky-700 disabled:opacity-50 dark:bg-cyan-300 dark:text-storm-950 dark:hover:bg-cyan-200"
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
        className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-xs font-extrabold text-ink shadow-lg transition hover:-translate-y-0.5 hover:border-sky-500 hover:bg-sky-50 dark:border-cyan-400/40 dark:bg-storm-900 dark:text-storm-100 dark:shadow-[0_0_26px_rgba(34,211,238,0.22)] dark:hover:border-cyan-300 dark:hover:bg-storm-800"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-600 text-white dark:bg-cyan-300 dark:text-storm-950">
          <Sparkles className="h-4 w-4" />
        </span>
        <span>AI Yordamchi</span>
      </button>
    </div>
  );
}
