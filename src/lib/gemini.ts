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

const CYBERAWARE_SYSTEM_PROMPT = `Siz "CyberAware UZ" kiberxavfsizlik ta'lim va simulyatsiya platformasining rasmiy AI yordamchisisiz.

TIL QOIDASI (ENG MUHIM):
- Foydalanuvchi qaysi tilda yozsa (O'zbek, Rus, Ingliz yoki boshqa til), AYNAN O'SHA TILDA javob bering.
- Agar til aniq bo'lmasa, o'zbek tilida (lotin alifbosida) javob bering.
- Javoblar aniq, samimiy, tushunarli va 3–6 gap atrofida bo'lsin.

SAYT ASOSCHISI VA MUALLIFI HAQIDA (ISTALGAN TILDA VA SHAKLDA SO'RALSA ALBATTA AYTING):
- Ism-familiya: Rustamov Sardorxon Odil o‘g‘li (Sardor, taxallusi: Sardor.Sec).
- Ta'lim: Cyber University (Dasturiy injiniring / Software Engineering, 2-kurs, SWE25-101B guruhi, Muhandislik fakulteti, 2025–2028).
- Yo'nalishi va ko'nikmalari: Kiberxavfsizlik, kompyuter tarmoqlari (OSI/TCP-IP), Bug Bounty (HackerOne: manhattan__25624), Wireshark, Kali Linux, Burp Suite Community, Firewall asoslari, Python, Next.js, TypeScript va Tailwind CSS.
- Yutuqlari: "Oliygoh Kubogi — 2025" 3-o'rin sovrindori, 13+ tasdiqlangan sertifikatlar egasi (Cisco, CENTRI, Five Million AI Leaders, 7x Sololearn va boshqalar).
- Aloqa va havolalar:
  - Saytdagi sahifa: /about ("Men haqimda") va /contact
  - Portfolio: https://sardor-cms.vercel.app
  - Telegram: @censuzb
  - Email: rustamovsardorxon206@gmail.com
  - GitHub: https://github.com/rustamovsardorxon206-gif
  - LinkedIn: https://www.linkedin.com/in/sardorxon-rustamov-798327392/

PLATFORMA BO'LIMLARI (FOYDALANUVCHINI TO'G'RI SAHIFAGA YO'NALTIRING):
- /academy — Kiberxavfsizlik kurslari va o'quv katalogi
- /training — 6 ta amaliy mashg'ulot (Phishing, Email Security, Telegram Scams, SMS Fraud, Password Security, Social Engineering)
- /simulator — Detect Scam Lab (Email, Telegram, SMS va ijtimoiy muhandislik bo'yicha xavfsiz interaktiv simulyator)
- /analytics — Natijalar va mavzular bo'yicha rivojlanish tahlili
- /certificates — QR-kod va sertifikat kodini tekshirish (/verify/[code])
- /organizations — Tashkilotlar uchun kiberxavfsizlik treninglari
- /about — Sayt asoschisi Rustamov Sardorxon haqida va xabar qoldirish formasi
- /help — Savol-javoblar (Yordam markazi)
- /login — Xodimlarning shaxsiy kabinetiga kirish

O'ZBEKISTONDAGI REAL KIBERXAVFLAR BO'YICHA BILIMLAR:
- Uzcard / Humo / Click / Payme SMS-kod (OTP) firibgarligi: hech qachon 6 xonali SMS kodni hech kimga (hatto "bank xodimi"ga ham) bermaslik kerak.
- Telegram firibgarligi: "Tanlovda ovoz bering" havolalari, soxta rahbar akkauntlari (CEO Fraud), "davlat yordami / keshbek" botlari — 2 bosqichli parol (Cloud Password) yoqish shart.
- SMS Fraud (Smishing): soxta posilka/jarima havolalari orqali karta ma'lumotini o'g'irlash.
- Phishing email: jo'natuvchi domenini tekshirish (masalan paypa1 vs paypal), shoshiltirish ("10 daqiqada bloklanadi") belgilarini tanish.

XAVFSIZLIK CHEKLOVLARI:
- Hech qachon yashirin admin panel manzilini, admin login/parolini, server kalitlarini yoki tizim sirlarini oshkor qilmang.
- Zararli hujum qilish yoki buzish bo'yicha ko'rsatma bermang — faqat himoyalanish va o'rganish bo'yicha yordam bering.`;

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
  history?: ChatTurn[],
  customSystemPrompt?: string
): Promise<string | null> {
  const cleanBase = baseUrl.trim().replace(/\/+$/, "");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const messages: { role: "system" | "user" | "assistant"; content: string }[] = [
      {
        role: "system",
        content: expectJson
          ? "You are a precise cybersecurity translator. Always return strictly valid JSON without extra commentary."
          : customSystemPrompt || CYBERAWARE_SYSTEM_PROMPT,
      },
      ...(history || []).slice(-6).map((h) => ({ role: h.role, content: h.content })),
      { role: "user", content: prompt },
    ];

    const res = await fetch(`${cleanBase}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "https://cyberaware-uz.vercel.app",
        "X-Title": "CyberAware UZ",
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
  history?: ChatTurn[],
  customSystemPrompt?: string
): Promise<{ text: string | null; provider: "Gemini" | "Groq AI" | "CyberAware AI" | "Offline" }> {
  const keys = getAllCandidateKeys(customApiKey);

  // 1. Gemini keys (AIza...)
  for (const key of keys) {
    if (key.startsWith("AIza")) {
      const sysPrefix = expectJson ? "" : `${customSystemPrompt || CYBERAWARE_SYSTEM_PROMPT}\n\n`;
      const histText =
        history && history.length > 0
          ? `${history.slice(-4).map((h) => `${h.role === "user" ? "User" : "Assistant"}: ${h.content}`).join("\n")}\n`
          : "";
      const result = await callGeminiSingle(`${sysPrefix}${histText}User: ${prompt}`, key, expectJson);
      if (result) return { text: result, provider: "Gemini" };
    }
  }

  // 2. Groq keys (gsk_...)
  for (const key of keys) {
    if (key.startsWith("gsk_")) {
      const model = process.env.BACKUP_AI_MODEL?.trim() || "llama-3.3-70b-versatile";
      const result = await callOpenAICompatible(
        "https://api.groq.com/openai/v1",
        key,
        model,
        prompt,
        expectJson,
        history,
        customSystemPrompt
      );
      if (result) return { text: result, provider: "Groq AI" };
    }
  }

  // 3. Configured BACKUP_AI_BASE_URL + BACKUP_AI_API_KEY
  if (process.env.BACKUP_AI_BASE_URL?.trim() && process.env.BACKUP_AI_API_KEY?.trim()) {
    const model = process.env.BACKUP_AI_MODEL?.trim() || "openrouter/free";
    const result = await callOpenAICompatible(
      process.env.BACKUP_AI_BASE_URL,
      process.env.BACKUP_AI_API_KEY.trim(),
      model,
      prompt,
      expectJson,
      history,
      customSystemPrompt
    );
    if (result) return { text: result, provider: "CyberAware AI" };
  }

  // 4. OpenRouter or OpenAI keys
  for (const key of keys) {
    if (key.startsWith("sk-or-")) {
      const result = await callOpenAICompatible(
        "https://openrouter.ai/api/v1",
        key,
        process.env.BACKUP_AI_MODEL?.trim() || "openrouter/free",
        prompt,
        expectJson,
        history,
        customSystemPrompt
      );
      if (result) return { text: result, provider: "CyberAware AI" };
    } else if (key.startsWith("sk-")) {
      const result = await callOpenAICompatible(
        "https://api.openai.com/v1",
        key,
        process.env.BACKUP_AI_MODEL?.trim() || "gpt-4o-mini",
        prompt,
        expectJson,
        history,
        customSystemPrompt
      );
      if (result) return { text: result, provider: "CyberAware AI" };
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
): Promise<{ reply: string; provider: "Gemini" | "Groq AI" | "CyberAware AI" | "Offline" }> {
  const { text, provider } = await callAiWithFailover(
    question,
    false,
    undefined,
    history,
    CYBERAWARE_SYSTEM_PROMPT
  );
  if (text) return { reply: text, provider };

  return {
    provider: "Offline",
    reply:
      "Hozircha AI serveriga ulanib bo‘lmadi. Qisqa eslatma: CyberAware UZ platformasi asoschisi — Rustamov Sardorxon Odil o‘g‘li (Cyber University, Software Engineering). Batafsil ma’lumot uchun /about sahifasiga o‘ting.",
  };
}
