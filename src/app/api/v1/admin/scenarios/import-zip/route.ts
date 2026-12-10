import { NextResponse } from "next/server";
import JSZip from "jszip";
import * as XLSX from "xlsx";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15MB guard

interface ParsedScenarioInput {
  topicCode?: string;
  topicName?: string;
  channel?: string;
  difficulty?: string;
  title: string;
  senderName?: string;
  senderEmail?: string;
  replyTo?: string | null;
  subject?: string;
  body: string;
  linkText?: string | null;
  hiddenUrl?: string | null;
  attachmentName?: string | null;
  imageData?: string | null;
  isPhishing?: boolean;
  redFlagTarget?: string | null;
  redFlags?: string[];
  explanation: string;
  translations?: Record<string, unknown>;
}

function mapDifficulty(raw: unknown): "EASY" | "MEDIUM" | "HARD" {
  const s = String(raw || "").toLowerCase();
  if (s.includes("easy") || s.includes("oson") || s === "1") return "EASY";
  if (s.includes("hard") || s.includes("qiyin") || s === "3") return "HARD";
  return "MEDIUM";
}

function mapTopicCode(rawTopic: unknown, topicByCode: Map<string, string>, topicByName: Map<string, string>, defaultId: string): string {
  const s = String(rawTopic || "").trim();
  if (!s) return defaultId;
  if (topicByCode.has(s)) return topicByCode.get(s)!;
  const low = s.toLowerCase();
  for (const [name, id] of Array.from(topicByName.entries())) {
    if (low.includes(name) || name.includes(low)) return id;
  }
  if (low.includes("jo'natuvchi") || low.includes("jo‘natuvchi") || low.includes("manzil")) {
    return topicByCode.get("SENDER_ADDRESS") || defaultId;
  }
  if (low.includes("shoshilinch") || low.includes("talab") || low.includes("bosim")) {
    return topicByCode.get("URGENT_REQUEST") || defaultId;
  }
  if (low.includes("havola") || low.includes("link") || low.includes("url")) {
    return topicByCode.get("SUSPICIOUS_LINK") || defaultId;
  }
  if (low.includes("fayl") || low.includes("ilova") || low.includes("attachment")) {
    return topicByCode.get("ATTACHMENT_RISK") || defaultId;
  }
  return defaultId;
}

async function extractXlsxRowImages(buffer: ArrayBuffer): Promise<Map<number, string>> {
  const rowImages = new Map<number, string>();
  try {
    const zip = await JSZip.loadAsync(buffer);
    const relsFile = zip.file("xl/drawings/_rels/drawing1.xml.rels");
    const drawFile = zip.file("xl/drawings/drawing1.xml");
    if (!relsFile || !drawFile) return rowImages;

    const relsXml = await relsFile.async("string");
    const drawXml = await drawFile.async("string");

    const ridToTarget = new Map<string, string>();
    const relRegex = /Id="(rId\d+)"[^>]*Target="([^"]+)"/g;
    let m: RegExpExecArray | null;
    while ((m = relRegex.exec(relsXml)) !== null) {
      const target = m[2].replace(/^\.\.\//, "xl/");
      ridToTarget.set(m[1], target);
    }

    const anchorRegex = /<xdr:(?:twoCellAnchor|oneCellAnchor)[\s\S]*?<\/xdr:(?:twoCellAnchor|oneCellAnchor)>/g;
    let a: RegExpExecArray | null;
    while ((a = anchorRegex.exec(drawXml)) !== null) {
      const block = a[0];
      const rowMatch = block.match(/<xdr:from>[\s\S]*?<xdr:row>(\d+)<\/xdr:row>/);
      const embedMatch = block.match(/r:embed="(rId\d+)"/);
      if (!rowMatch || !embedMatch) continue;
      const rowIdx = Number(rowMatch[1]) + 1; // 1-indexed Excel row (row 2 => index 2)
      const mediaPath = ridToTarget.get(embedMatch[1]);
      if (!mediaPath) continue;
      const mediaFile = zip.file(mediaPath);
      if (!mediaFile) continue;
      const b64 = await mediaFile.async("base64");
      const ext = mediaPath.toLowerCase().endsWith(".jpg") || mediaPath.toLowerCase().endsWith(".jpeg") ? "jpeg" : "png";
      rowImages.set(rowIdx, `data:image/${ext};base64,${b64}`);
    }
  } catch (err) {
    console.warn("[XLSX Image Extract Warning]", err);
  }
  return rowImages;
}

async function parseExcelBuffer(buffer: ArrayBuffer): Promise<ParsedScenarioInput[]> {
  const wb = XLSX.read(buffer, { type: "array" });
  const results: ParsedScenarioInput[] = [];
  const rowImages = await extractXlsxRowImages(buffer);

  // Format A: P25 Test + Kalit (e.g. P25_Fishing_Aniqlash_Testi_30ta.xlsx / 110ta.xlsx)
  if (wb.Sheets["Test"] && wb.Sheets["Kalit"]) {
    const testRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets["Test"], { defval: "" });
    const kalitRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets["Kalit"], { defval: "" });
    const kalitByNo = new Map<string, Record<string, unknown>>();
    for (const kr of kalitRows) {
      const num = String(kr["№"] ?? "").trim();
      if (num) kalitByNo.set(num, kr);
    }

    testRows.forEach((tr, idx) => {
      const num = String(tr["№"] ?? idx + 1).trim();
      const kr = kalitByNo.get(num);
      if (!kr) return;

      const excelRow = idx + 2;
      const imgData = rowImages.get(excelRow) || null;
      const rawText = String(tr["Xabar namunasi"] ?? "").trim();
      const variants = String(tr["2-savol variantlari (asosiy sabab/belgi)"] ?? "").trim();
      const ans1 = String(kr["To'g'ri javob (1)"] ?? kr["To‘g‘ri javob (1)"] ?? "B").trim().toUpperCase();
      const isPhishing = ans1 !== "A";
      const topicName = String(kr["Mavzu"] ?? "Jo‘natuvchi manzili").trim();
      const explanation = String(kr["Izoh"] ?? "").trim();
      if (!explanation) return;

      const bodyParts = [
        rawText || (imgData ? "Quyidagi xabar namunasini diqqat bilan tekshiring va xavfsiz yoki phishing ekanini aniqlang." : ""),
        variants ? `\nAsosiy belgilar:\n${variants}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      results.push({
        topicName,
        channel: "EMAIL",
        difficulty: String(kr["Qiyinlik"] ?? "MEDIUM"),
        title: `P25 Vaziyat #${num} — ${topicName}`,
        senderName: "Simulyator xabari",
        senderEmail: isPhishing ? "security-alert@check-domain.uz" : "info@cyberuniversity.uz",
        subject: `Vaziyat #${num}: ${topicName}`,
        body: bodyParts || "Xabar namunasini tekshiring.",
        imageData: imgData,
        isPhishing,
        redFlagTarget: isPhishing ? "sender" : null,
        redFlags: isPhishing ? [topicName] : [],
        explanation,
      });
    });
  }

  // Format B: Boshqa_savollar + Boshqa_kalit (80 ta nazariy savollar)
  if (wb.Sheets["Boshqa_savollar"] && wb.Sheets["Boshqa_kalit"]) {
    const qRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets["Boshqa_savollar"], { defval: "" });
    const kRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets["Boshqa_kalit"], { defval: "" });
    const kByNo = new Map<string, Record<string, unknown>>();
    for (const kr of kRows) {
      const num = String(kr["№"] ?? "").trim();
      if (num) kByNo.set(num, kr);
    }

    for (const qr of qRows) {
      const num = String(qr["№"] ?? "").trim();
      const kr = kByNo.get(num);
      const savol = String(qr["Savol"] ?? "").trim();
      const variants = String(qr["Variantlar (A-D)"] ?? "").trim();
      if (!savol || !kr) continue;
      const ans = String(kr["To'g'ri javob"] ?? kr["To‘g‘ri javob"] ?? "").trim();
      const izoh = String(kr["Izoh"] ?? "").trim();
      const mavzu = String(qr["Mavzu"] ?? kr["Mavzu"] ?? "Kiberxavfsizlik").trim();

      results.push({
        topicName: mavzu,
        channel: "TELEGRAM",
        difficulty: "MEDIUM",
        title: `Nazariy savol #${num} — ${mavzu}`,
        senderName: "CyberLearn Test",
        senderEmail: "quiz@cyberlearn.uz",
        subject: savol,
        body: `${savol}\n\n${variants}`,
        isPhishing: true,
        redFlagTarget: "urgency",
        redFlags: [`To‘g‘ri javob: ${ans}`],
        explanation: `To‘g‘ri javob: ${ans}. ${izoh}`,
      });
    }
  }

  // Format C: Generic tabular Excel (first sheet if nothing matched above)
  if (results.length === 0) {
    const firstSheet = wb.Sheets[wb.SheetNames[0]];
    if (firstSheet) {
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(firstSheet, { defval: "" });
      for (const r of rows) {
        const title = String(r.title || r.Title || r.Sarlavha || r.Savol || r.subject || "").trim();
        const body = String(r.body || r.Body || r.Matn || r.Xabar || r.Variantlar || title).trim();
        const explanation = String(r.explanation || r.Explanation || r.Izoh || "Ekspert tahlili.").trim();
        if (!title && !body) continue;
        results.push({
          topicCode: String(r.topicCode || r.Mavzu || ""),
          channel: String(r.channel || r.Kanal || "EMAIL"),
          difficulty: String(r.difficulty || r.Qiyinlik || "MEDIUM"),
          title: title || body.slice(0, 80),
          senderName: String(r.senderName || r.Jonatuvchi || "Simulyator"),
          senderEmail: String(r.senderEmail || "notice@cyberlearn.uz"),
          subject: String(r.subject || title || "Xabar"),
          body,
          isPhishing: r.isPhishing !== undefined ? Boolean(r.isPhishing) : true,
          explanation,
        });
      }
    }
  }

  return results;
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ error: "Fayl tanlanmadi" }, { status: 400 });
    }
    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json({ error: "Fayl hajmi 15MB dan oshmasligi kerak" }, { status: 413 });
    }

    const topics = await prisma.topic.findMany({ where: { organizationId: admin.organizationId } });
    const defaultTopicId = topics[0]?.id;
    if (!defaultTopicId) {
      return NextResponse.json({ error: "Avval kamida bitta mavzu mavjud bo‘lishi kerak" }, { status: 400 });
    }
    const topicByCode = new Map(topics.map((t) => [t.code, t.id]));
    const topicByName = new Map(topics.map((t) => [t.nameUz.toLowerCase(), t.id]));

    const name = file.name.toLowerCase();
    const arrayBuffer = await file.arrayBuffer();
    const parsedItems: ParsedScenarioInput[] = [];

    if (name.endsWith(".zip")) {
      const zip = await JSZip.loadAsync(arrayBuffer);
      const entries = Object.values(zip.files).filter((f) => !f.dir);
      for (const entry of entries) {
        const ename = entry.name.toLowerCase();
        if (ename.endsWith(".json")) {
          const content = await entry.async("string");
          const data = JSON.parse(content);
          parsedItems.push(...(Array.isArray(data) ? data : [data]));
        } else if (ename.endsWith(".xlsx") || ename.endsWith(".xls") || ename.endsWith(".csv")) {
          const buf = await entry.async("arraybuffer");
          parsedItems.push(...(await parseExcelBuffer(buf)));
        }
      }
    } else if (name.endsWith(".xlsx") || name.endsWith(".xls") || name.endsWith(".csv")) {
      parsedItems.push(...(await parseExcelBuffer(arrayBuffer)));
    } else if (name.endsWith(".json")) {
      const text = new TextDecoder().decode(arrayBuffer);
      const data = JSON.parse(text);
      parsedItems.push(...(Array.isArray(data) ? data : [data]));
    } else if (name.endsWith(".txt")) {
      const text = new TextDecoder().decode(arrayBuffer);
      const blocks = text.split(/\n-{3,}\n|\n{2,}/).map((b) => b.trim()).filter(Boolean);
      blocks.forEach((b, i) => {
        parsedItems.push({
          title: `Matnli vaziyat #${i + 1}`,
          body: b,
          isPhishing: true,
          explanation: "Yuklangan matnli hujjatdan yaratilgan vaziyat.",
        });
      });
    } else {
      return NextResponse.json(
        { error: "Qo‘llab-quvvatlanadigan formatlar: .xlsx, .xls, .csv, .json, .txt, .zip" },
        { status: 400 }
      );
    }

    let importedCount = 0;
    for (const item of parsedItems) {
      if (!item.title || !item.body || !item.explanation) continue;
      const diff = mapDifficulty(item.difficulty);
      const chan = ["EMAIL", "TELEGRAM", "SMS"].includes(String(item.channel || "").toUpperCase())
        ? (String(item.channel).toUpperCase() as "EMAIL" | "TELEGRAM" | "SMS")
        : "EMAIL";
      const topicId = mapTopicCode(
        item.topicCode || item.topicName,
        topicByCode,
        topicByName,
        defaultTopicId
      );

      await prisma.scenario.create({
        data: {
          organizationId: admin.organizationId,
          topicId,
          channel: chan,
          difficulty: diff,
          points: diff === "HARD" ? 3 : diff === "MEDIUM" ? 2 : 1,
          title: String(item.title).slice(0, 220),
          senderName: String(item.senderName || "Noma’lum jo‘natuvchi"),
          senderEmail: String(item.senderEmail || "unknown@example.com"),
          replyTo: item.replyTo ? String(item.replyTo) : null,
          subject: String(item.subject || item.title).slice(0, 220),
          body: String(item.body),
          linkText: item.linkText ? String(item.linkText) : null,
          hiddenUrl: item.hiddenUrl ? String(item.hiddenUrl) : null,
          attachmentName: item.attachmentName ? String(item.attachmentName) : null,
          imageData: item.imageData || null,
          isPhishing: Boolean(item.isPhishing ?? true),
          redFlagTarget: item.redFlagTarget ? String(item.redFlagTarget) : null,
          redFlagsJson: JSON.stringify(Array.isArray(item.redFlags) ? item.redFlags : []),
          explanation: String(item.explanation),
          translationsJson:
            item.translations && typeof item.translations === "object"
              ? JSON.stringify(item.translations)
              : "{}",
        },
      });
      importedCount += 1;
    }

    return NextResponse.json({
      ok: true,
      importedCount,
      message: `${importedCount} ta savol/vaziyat hujjatdan muvaffaqiyatli yuklandi!`,
    });
  } catch (err) {
    console.error("[Document Import Error]", err);
    return NextResponse.json(
      { error: "Hujjatni o‘qishda xatolik. Formatni tekshiring (.xlsx, .csv, .json, .txt, .zip)." },
      { status: 400 }
    );
  }
}
