"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Bot, Send, X, Sparkles, Loader2 } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  provider?: string;
}

export function AiAssistantWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Assalomu alaykum! Men CyberLearn AI Yordamchisiman. Phishing xatlarini tekshirish yoki kiberxavfsizlik bo‘yicha istalgan savolingizni bering.",
    },
  ]);

  // Imtihon vaqtida (test yechish sahifasida) anti-cheat uchun yashiriladi
  const isExamScreen = /^\/learning\/[^/]+$/.test(pathname || "");
  if (isExamScreen) return null;

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const q = input.trim();
    if (!q || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/v1/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || data.error || "Javob olishda xatolik yuz berdi.",
          provider: data.provider,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Tarmoq xatosi. Qayta urinib ko‘ring." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="cyber-card mb-3 flex h-[430px] w-[340px] flex-col overflow-hidden sm:w-[370px]">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-[#60A5FA]/25">
            <div className="flex items-center gap-2.5">
              <div className="neon-icon-box-active !h-8 !w-8">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-sm font-bold">
                  AI Yordamchi
                  <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
                </div>
                <div className="text-[11px] text-slate-400">Kiberxavfsizlik maslahatchisi</div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              aria-label="Yopish"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-gradient-to-r from-[#38BDF8] to-[#3B82F6] text-white"
                      : "border border-slate-200 bg-slate-100 text-slate-800 dark:border-[#60A5FA]/25 dark:bg-[#081330]/90 dark:text-slate-100"
                  }`}
                >
                  {m.text}
                </div>
                {m.provider && (
                  <span className="mt-1 px-1 text-[10px] text-slate-400">
                    Manba: <strong className="text-[#38BDF8]">{m.provider}</strong>
                  </span>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#38BDF8]" />
                AI o‘ylamoqda...
              </div>
            )}
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-slate-200 p-3 dark:border-[#60A5FA]/25"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Savol yozing (masalan: Phishing nima?)"
              className="cyber-input py-2 text-xs"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="cyber-btn-primary shrink-0 px-3 py-2"
              aria-label="Yuborish"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2.5 rounded-full border border-[#60A5FA]/50 bg-gradient-to-r from-[#0F2358] via-[#1D4ED8]/80 to-[#0EA5E9]/80 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(59,130,246,0.45),inset_0_1px_1px_rgba(255,255,255,0.35)] backdrop-blur-xl transition hover:scale-105"
      >
        <Bot className="h-4 w-4 text-[#7DD3FC]" />
        AI Yordamchi
      </button>
    </div>
  );
}
