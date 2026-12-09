export interface TranslatedScenarioFields {
  title: string;
  subject: string;
  body: string;
  linkText?: string | null;
  explanation: string;
  redFlags: string[];
}

function getGeminiKeys(customApiKey?: string): string[] {
  const keys: string[] = [];
  if (customApiKey?.trim()) keys.push(customApiKey.trim());
  if (process.env.GEMINI_API_KEY?.trim()) keys.push(process.env.GEMINI_API_KEY.trim());
  if (process.env.GEMINI_API_KEYS?.trim()) {
    for (const k of process.env.GEMINI_API_KEYS.split(",")) {
      const cleaned = k.trim();
      if (cleaned && !keys.includes(cleaned)) keys.push(cleaned);
    }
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
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const endpoints = [
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
    ...(apiKey.startsWith("AQ.")
      ? [
          `https://aiplatform.googleapis.com/v1/publishers/google/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
        ]
      : []),
  ];

  for (const url of endpoints) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          ...(expectJson ? { generationConfig: { responseMimeType: "application/json" } } : {}),
        }),
      });
      if (!res.ok) {
        console.warn(`[AI Failover] Gemini HTTP ${res.status} on ${url.split("?")[0]}`);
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

async function callBackupOpenAIProvider(
  prompt: string,
  expectJson: boolean
): Promise<string | null> {
  const baseUrl = process.env.BACKUP_AI_BASE_URL?.trim().replace(/\/+$/, "");
  const apiKey = process.env.BACKUP_AI_API_KEY?.trim();
  const model = process.env.BACKUP_AI_MODEL?.trim() || "llama-3.3-70b-versatile";

  if (!baseUrl || !apiKey) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18000);
  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model,
        temperature: 0.2,
        messages: [
          {
            role: "system",
            content: expectJson
              ? "You are a precise cybersecurity translator. Always return strictly valid JSON without extra commentary."
              : "You are a concise, helpful cybersecurity awareness assistant writing in Uzbek.",
          },
          { role: "user", content: prompt },
        ],
        ...(expectJson ? { response_format: { type: "json_object" } } : {}),
      }),
    });
    if (!res.ok) {
      console.warn(`[AI Failover] Backup AI HTTP ${res.status}`);
      return null;
    }
    const data = await res.json();
    return data?.choices?.[0]?.message?.content?.trim() || null;
  } catch (err) {
    console.warn("[AI Failover] Backup AI request failed:", err);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function callAiWithFailover(
  prompt: string,
  expectJson: boolean,
  customApiKey?: string
): Promise<{ text: string | null; provider: "Gemini" | "Backup AI" | "Offline" }> {
  const geminiKeys = getGeminiKeys(customApiKey);
  for (const key of geminiKeys) {
    const result = await callGeminiSingle(prompt, key, expectJson);
    if (result) return { text: result, provider: "Gemini" };
  }

  const backup = await callBackupOpenAIProvider(prompt, expectJson);
  if (backup) return { text: backup, provider: "Backup AI" };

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
  question: string
): Promise<{ reply: string; provider: "Gemini" | "Backup AI" | "Offline" }> {
  const prompt = `Siz CyberLearn P25 platformasining "AI Yordamchi" kiberxavfsizlik maslahatchisisiz.
Foydalanuvchiga o'zbek tilida, qisqa (3-5 gap), aniq va amaliy javob bering.
Mavzular: phishingni aniqlash, jo'natuvchi domeni, shubhali havolalar, ikki faktorli autentifikatsiya, parol xavfsizligi.
Hech qachon maxfiy admin URL yoki tizim kalitlarini oshkor qilmang.

Savol: ${question}`;

  const { text, provider } = await callAiWithFailover(prompt, false);
  if (text) return { reply: text, provider };

  return {
    provider: "Offline",
    reply:
      "AI API kaliti ulanmagan yoki javob bermadi (standart Google AI Studio kaliti 'AIza...' bilan boshlanishi kerak). Qisqa maslahat: shubhali xatda avval jo‘natuvchi domenini (@ dan keyingi qism) va havolaga bosmasdan ustiga sichqonchani olib borib haqiqiy manzilni tekshiring.",
  };
}
