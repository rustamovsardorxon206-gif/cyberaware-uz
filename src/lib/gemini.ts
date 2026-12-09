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
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          ...(expectJson ? { generationConfig: { responseMimeType: "application/json" } } : {}),
        }),
      }
    );
    if (!res.ok) {
      console.warn(`[AI Failover] Gemini HTTP ${res.status} — trying next key/provider`);
      return null;
    }
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
  } catch (err) {
    console.warn("[AI Failover] Gemini request failed:", err);
    return null;
  } finally {
    clearTimeout(timer);
  }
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
              : "You are a concise, helpful cybersecurity awareness coach writing in Uzbek.",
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
): Promise<string | null> {
  // 1. Primary: Try all configured Gemini keys in order
  const geminiKeys = getGeminiKeys(customApiKey);
  for (const key of geminiKeys) {
    const result = await callGeminiSingle(prompt, key, expectJson);
    if (result) return result;
  }

  // 2. Fallback: OpenAI-compatible backup provider (Groq, OpenRouter, Cerebras, Mistral, etc.)
  return callBackupOpenAIProvider(prompt, expectJson);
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

  const rawText = await callAiWithFailover(prompt, true, customApiKey);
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

  const aiText = await callAiWithFailover(prompt, false);
  return aiText || fallback;
}
