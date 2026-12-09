import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  groupId: z.string().min(1),
  durationMinutes: z.number().int().min(5).max(180).default(25),
  passingScore: z.number().int().min(50).max(100).default(75),
  randomizeOrder: z.boolean().default(true),
  scenarioIds: z.array(z.string()).min(1),
});

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Kampaniya ma’lumotlari to‘liq emas" }, { status: 400 });
  }

  const campaign = await prisma.campaign.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      organizationId: admin.organizationId,
      groupId: parsed.data.groupId,
      durationMinutes: parsed.data.durationMinutes,
      passingScore: parsed.data.passingScore,
      randomizeOrder: parsed.data.randomizeOrder,
      status: "ACTIVE",
      scenarios: {
        create: parsed.data.scenarioIds.map((sid, idx) => ({
          scenarioId: sid,
          orderIndex: idx,
        })),
      },
    },
  });

  return NextResponse.json({ campaign });
}
