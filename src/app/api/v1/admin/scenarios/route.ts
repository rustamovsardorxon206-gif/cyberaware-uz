import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const scenarioSchema = z.object({
  topicId: z.string().min(1),
  channel: z.enum(["EMAIL", "TELEGRAM", "SMS"]).default("EMAIL"),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).default("MEDIUM"),
  title: z.string().min(3),
  senderName: z.string().min(2),
  senderEmail: z.string().min(2),
  replyTo: z.string().optional().nullable(),
  subject: z.string().min(2),
  body: z.string().min(10),
  linkText: z.string().optional().nullable(),
  hiddenUrl: z.string().optional().nullable(),
  attachmentName: z.string().optional().nullable(),
  isPhishing: z.boolean(),
  redFlagTarget: z.string().optional().nullable(),
  redFlags: z.array(z.string()).default([]),
  explanation: z.string().min(5),
});

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });

  const body = await req.json();
  const parsed = scenarioSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Vaziyat maydonlari noto‘g‘ri" }, { status: 400 });
  }

  const d = parsed.data;
  const points = d.difficulty === "HARD" ? 3 : d.difficulty === "MEDIUM" ? 2 : 1;

  const scenario = await prisma.scenario.create({
    data: {
      topicId: d.topicId,
      organizationId: admin.organizationId,
      channel: d.channel,
      difficulty: d.difficulty,
      points,
      title: d.title,
      senderName: d.senderName,
      senderEmail: d.senderEmail,
      replyTo: d.replyTo || null,
      subject: d.subject,
      body: d.body,
      linkText: d.linkText || null,
      hiddenUrl: d.hiddenUrl || null,
      attachmentName: d.attachmentName || null,
      isPhishing: d.isPhishing,
      redFlagTarget: d.redFlagTarget || null,
      redFlagsJson: JSON.stringify(d.redFlags),
      explanation: d.explanation,
    },
  });

  return NextResponse.json({ scenario });
}
