import { NextResponse } from "next/server";
import JSZip from "jszip";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const MAX_ZIP_BYTES = 10 * 1024 * 1024; // 10MB guard against Zip Bomb

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    if (!file || !file.name.toLowerCase().endsWith(".zip")) {
      return NextResponse.json({ error: "Faqat .zip fayl yuklash mumkin" }, { status: 400 });
    }
    if (file.size > MAX_ZIP_BYTES) {
      return NextResponse.json({ error: "ZIP fayl hajmi 10MB dan oshmasligi kerak" }, { status: 413 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(arrayBuffer);

    const topics = await prisma.topic.findMany({ where: { organizationId: admin.organizationId } });
    const defaultTopicId = topics[0]?.id;
    if (!defaultTopicId) {
      return NextResponse.json({ error: "Avval kamida bitta mavzu mavjud bo‘lishi kerak" }, { status: 400 });
    }
    const topicByCode = new Map(topics.map((t) => [t.code, t.id]));

    let importedCount = 0;
    const entries = Object.values(zip.files).filter((f) => !f.dir && f.name.endsWith(".json"));

    for (const entry of entries) {
      const content = await entry.async("string");
      const items = JSON.parse(content);
      const list = Array.isArray(items) ? items : [items];

      for (const item of list) {
        if (!item.title || !item.body || !item.explanation) continue;
        const diff = ["EASY", "MEDIUM", "HARD"].includes(item.difficulty) ? item.difficulty : "MEDIUM";
        const chan = ["EMAIL", "TELEGRAM", "SMS"].includes(item.channel) ? item.channel : "EMAIL";
        const translationsJson =
          item.translations && typeof item.translations === "object"
            ? JSON.stringify(item.translations)
            : "{}";
        await prisma.scenario.create({
          data: {
            organizationId: admin.organizationId,
            topicId: topicByCode.get(item.topicCode) || defaultTopicId,
            channel: chan,
            difficulty: diff,
            points: diff === "HARD" ? 3 : diff === "MEDIUM" ? 2 : 1,
            title: String(item.title),
            senderName: String(item.senderName || "Noma’lum jo‘natuvchi"),
            senderEmail: String(item.senderEmail || "unknown@example.com"),
            replyTo: item.replyTo ? String(item.replyTo) : null,
            subject: String(item.subject || item.title),
            body: String(item.body),
            linkText: item.linkText ? String(item.linkText) : null,
            hiddenUrl: item.hiddenUrl ? String(item.hiddenUrl) : null,
            attachmentName: item.attachmentName ? String(item.attachmentName) : null,
            isPhishing: Boolean(item.isPhishing ?? true),
            redFlagTarget: item.redFlagTarget ? String(item.redFlagTarget) : null,
            redFlagsJson: JSON.stringify(Array.isArray(item.redFlags) ? item.redFlags : []),
            explanation: String(item.explanation),
            translationsJson,
          },
        });
        importedCount += 1;
      }
    }

    return NextResponse.json({
      ok: true,
      importedCount,
      message: `${importedCount} ta vaziyat ZIP arxivdan muvaffaqiyatli yuklandi`,
    });
  } catch (err) {
    console.error("[ZIP Import Error]", err);
    return NextResponse.json({ error: "ZIP faylni o‘qishda xatolik (ichida JSON savollar bo‘lishi kerak)" }, { status: 400 });
  }
}
