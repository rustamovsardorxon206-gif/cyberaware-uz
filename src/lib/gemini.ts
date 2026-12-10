export interface TranslatedScenarioFields {
  title: string;
  subject: string;
  body: string;
  linkText?: string | null;
  explanation: string;
  redFlags: string[];
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

function getAllCandidateKeys(customApiKey?: string): string[] {
  const raw = [
    customApiKey,
    process.env.GEMINI_API_KEY,
    ...(process.env.GEMINI_API_KEYS ? process.env.GEMINI_API_KEYS.split(",") : []),
    process.env.GROQ_API_KEY,
    process.env.OPENAI_API_KEY,
    process.env.BACKUP_AI_API_KEY,
  ];
  const keys: string[] = [];
  for (const item of raw) {
    const cleaned = item?.trim();
    if (cleaned && !keys.includes(cleaned)) keys.push(cleaned);
  }
  return keys;
}

function stripJsonFences(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return match ? match[1].trim() : trimmed;
}

async function callGeminiSingle(
  prompt: string,
  apiKey: string,
  expectJson: boolean
): Promise<string | null> {
  const models = [
    process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash",
    "gemini-2.0-flash",
  ];
  const uniqueModels = Array.from(new Set(models));

  for (const model of uniqueModels) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          ...(expectJson
            ? { generationConfig: { responseMimeType: "application/json" } }
            : {}),
        }),
      });
      if (!res.ok) {
        console.warn(`[AI Failover] Gemini HTTP ${res.status} on ${model}`);
        continue;
      }
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (text) return text;
    } catch (err) {
      console.warn("[AI Failover] Gemini request failed:", err);
    } finally {
      clearTimeout(timer);
    }
  }
  return null;
}

async function callOpenAICompatible(
  baseUrl: string,
  apiKey: string,
  model: string,
  prompt: string,
  expectJson: boolean,
  history?: ChatTurn[]
): Promise<string | null> {
  const cleanBase = baseUrl.trim().replace(/\/+$/, "");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18000);
  try {
    const messages: { role: "system" | "user" | "assistant"; content: string }[] = [
      {
        role: "system",
        content: expectJson
          ? "You are a precise cybersecurity translator. Always return strictly valid JSON without extra commentary."
          : "Siz CyberAware UZ platformasining AI kiberxavfsizlik yordamchisisiz. Foydalanuvchiga o'zbek tilida, qisqa (3-5 gap), aniq va amaliy maslahat bering. Hech qachon maxfiy admin URL yoki tizim kalitlarini oshkor qilmang.",
      },
      ...(history || []).slice(-6).map((h) => ({ role: h.role, content: h.content })),
      { role: "user", content: prompt },
    ];

    const res = await fetch(`${cleanBase}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model,
        temperature: expectJson ? 0.2 : 0.4,
        messages,
        ...(expectJson ? { response_format: { type: "json_object" } } : {}),
      }),
    });
    if (!res.ok) {
      console.warn(`[AI Failover] OpenAI-compat HTTP ${res.status} on ${cleanBase}`);
      return null;
    }
    const data = await res.json();
    return data?.choices?.[0]?.message?.content?.trim() || null;
  } catch (err) {
    console.warn("[AI Failover] OpenAI-compat request failed:", err);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function callAiWithFailover(
  prompt: string,
  expectJson: boolean,
  customApiKey?: string,
  history?: ChatTurn[]
): Promise<{ text: string | null; provider: "Gemini" | "Groq AI" | "Backup AI" | "Offline" }> {
  const keys = getAllCandidateKeys(customApiKey);

  // 1. Try explicit Gemini keys (AIza...)
  for (const key of keys) {
    if (key.startsWith("AIza")) {
      const fullPrompt =
        history && history.length > 0
          ? `${history.slice(-4).map((h) => `${h.role === "user" ? "Foydalanuvchi" : "AI"}: ${h.content}`).join("\n")}\nFoydalanuvchi: ${prompt}`
          : prompt;
      const result = await callGeminiSingle(fullPrompt, key, expectJson);
      if (result) return { text: result, provider: "Gemini" };
    }
  }

  // 2. Try Groq keys (gsk_...) automatically even if BASE_URL wasn't set
  for (const key of keys) {
    if (key.startsWith("gsk_")) {
      const model = process.env.BACKUP_AI_MODEL?.trim() || "llama-3.3-70b-versatile";
      const result = await callOpenAICompatible(
        "https://api.groq.com/openai/v1",
        key,
        model,
        prompt,
        expectJson,
        history
      );
      if (result) return { text: result, provider: "Groq AI" };
    }
  }

  // 3. Try configured BACKUP_AI_BASE_URL + BACKUP_AI_API_KEY
  if (process.env.BACKUP_AI_BASE_URL?.trim() && process.env.BACKUP_AI_API_KEY?.trim()) {
    const model = process.env.BACKUP_AI_MODEL?.trim() || "llama-3.3-70b-versatile";
    const result = await callOpenAICompatible(
      process.env.BACKUP_AI_BASE_URL,
      process.env.BACKUP_AI_API_KEY.trim(),
      model,
      prompt,
      expectJson,
      history
    );
    if (result) return { text: result, provider: "Backup AI" };
  }

  // 4. Try OpenRouter or OpenAI keys
  for (const key of keys) {
    if (key.startsWith("sk-or-")) {
      const result = await callOpenAICompatible(
        "https://openrouter.ai/api/v1",
        key,
        process.env.BACKUP_AI_MODEL?.trim() || "meta-llama/llama-3.3-70b-instruct:free",
        prompt,
        expectJson,
        history
      );
      if (result) return { text: result, provider: "Backup AI" };
    } else if (key.startsWith("sk-")) {
      const result = await callOpenAICompatible(
        "https://api.openai.com/v1",
        key,
        process.env.BACKUP_AI_MODEL?.trim() || "gpt-4o-mini",
        prompt,
        expectJson,
        history
      );
      if (result) return { text: result, provider: "Backup AI" };
    }
  }

  return { text: null, provider: "Offline" };
}

export async function translateScenarioWithGemini(
  scenario: TranslatedScenarioFields,
  targetLang: "ru" | "en",
  customApiKey?: string
): Promise<TranslatedScenarioFields | null> {
  const langName = targetLang === "ru" ? "Russian" : "English";
  const prompt = `Translate this cybersecurity awareness training scenario from Uzbek to natural, professional ${langName}.
Keep email addresses, fake domains, URLs, and technical clues intact so the phishing indicators remain accurate.
Return ONLY valid JSON with keys: title, subject, body, linkText, explanation, redFlags (array of strings).

Input JSON:
${JSON.stringify(scenario)}`;

  const { text: rawText } = await callAiWithFailover(prompt, true, customApiKey);
  if (!rawText) return null;

  try {
    return JSON.parse(stripJsonFences(rawText)) as TranslatedScenarioFields;
  } catch (err) {
    console.error("[AI Translate JSON Parse Error]", err);
    return null;
  }
}

export async function generateAiCoachSummary(
  employeeName: string,
  scorePercent: number,
  weakTopics: { topic: string; accuracy: number }[],
  mistakes: string[]
): Promise<string> {
  const fallback =
    weakTopics.length > 0
      ? `${employeeName}, umumiy natijangiz ${scorePercent}%. Asosiy e’tiborni «${weakTopics[0].topic}» (${weakTopics[0].accuracy}%) mavzusiga qarating: har qanday shoshilinch xatda avval jo‘natuvchi domenini (@ belgisidan keyingi qism) va yashirin havolani tekshiring.`
      : `${employeeName}, ajoyib natija (${scorePercent}%)! Barcha mavzularda shubhali va xavfsiz xabarlarni yuqori aniqlikda ajrata oldingiz.`;

  const prompt = `Siz tashkilot kiberxavfsizlik bo'yicha AI murabbiyisiz. O'zbek tilida, samimiy va aniq 3-4 gapdan iborat shaxsiy tavsiya yozing.
Xodim: ${employeeName}
Umumiy ball: ${scorePercent}%
Zaif mavzular: ${JSON.stringify(weakTopics)}
Yo'l qo'yilgan xatolar: ${JSON.stringify(mistakes)}`;

  const { text } = await callAiWithFailover(prompt, false);
  return text || fallback;
}

export async function askCyberAssistant(
  question: string,
  history?: ChatTurn[]
): Promise<{ reply: string; provider: "Gemini" | "Groq AI" | "Backup AI" | "Offline" }> {
  const prompt = `Siz CyberAware UZ platformasining "AI Yordamchi" kiberxavfsizlik maslahatchisisiz.
Foydalanuvchiga o'zbek tilida, qisqa (3-5 gap), aniq va amaliy javob bering.
Mavzular: phishingni aniqlash, Telegram va SMS firibgarliklar, jo'natuvchi domeni, shubhali havolalar, 2FA, parol xavfsizligi.
Hech qachon maxfiy admin URL yoki tizim kalitlarini oshkor qilmang.

Savol: ${question}`;

  const { text, provider } = await callAiWithFailover(prompt, false, undefined, history);
  if (text) return { reply: text, provider };

  return {
    provider: "Offline",
    reply:
      "AI API kaliti ulanmagan (Vercel Environment Variables ga `GROQ_API_KEY` yoki `GEMINI_API_KEY` qo‘shing). Qisqa maslahat: shubhali xatda avval jo‘natuvchi domenini (@ dan keyingi qism) va havolaga bosmasdan haqiqiy manzilni tekshiring.",
  };
}
