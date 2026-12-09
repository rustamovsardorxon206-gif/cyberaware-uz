import { NextResponse } from "next/server";
import JSZip from "jszip";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });

  const scenarios = await prisma.scenario.findMany({
    where: { organizationId: admin.organizationId },
    include: { topic: { select: { code: true, nameUz: true } } },
    orderBy: { createdAt: "asc" },
  });

  const payload = scenarios.map((s) => {
    let redFlags: string[] = [];
    let translations: Record<string, unknown> = {};
    try {
      redFlags = JSON.parse(s.redFlagsJson);
    } catch {}
    try {
      translations = JSON.parse(s.translationsJson);
    } catch {}

    return {
      topicCode: s.topic.code,
      channel: s.channel,
      difficulty: s.difficulty,
      points: s.points,
      title: s.title,
      senderName: s.senderName,
      senderEmail: s.senderEmail,
      replyTo: s.replyTo,
      subject: s.subject,
      body: s.body,
      linkText: s.linkText,
      hiddenUrl: s.hiddenUrl,
      attachmentName: s.attachmentName,
      isPhishing: s.isPhishing,
      redFlagTarget: s.redFlagTarget,
      redFlags,
      explanation: s.explanation,
      translations,
    };
  });

  const zip = new JSZip();
  zip.file("scenarios-with-translations.json", JSON.stringify(payload, null, 2));
  const buffer = await zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
    compressionOptions: { level: 9 },
  });

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="cyberlearn-scenarios-translations.zip"',
    },
  });
}
