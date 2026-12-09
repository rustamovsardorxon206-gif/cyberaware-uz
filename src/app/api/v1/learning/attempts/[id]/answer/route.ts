import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const answerSchema = z.object({
  scenarioId: z.string().min(1),
  selectedIsPhishing: z.boolean(),
  clickedRedFlag: z.string().nullable().optional(),
  currentQuestionIdx: z.number().int().min(0).optional(),
});

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Kirish talab etiladi" }, { status: 401 });

  const body = await req.json();
  const parsed = answerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Javob ma’lumoti noto‘g‘ri" }, { status: 400 });
  }

  const attempt = await prisma.attempt.findFirst({
    where: { id: params.id, userId: session.userId },
  });
  if (!attempt) return NextResponse.json({ error: "Urinish topilmadi" }, { status: 404 });
  if (attempt.status === "LOCKED") {
    return NextResponse.json({ error: "Test bloklangan. Admin ruxsatini kuting" }, { status: 423 });
  }
  if (attempt.status === "COMPLETED") {
    return NextResponse.json({ error: "Test allaqachon yakunlangan" }, { status: 409 });
  }

  const scenario = await prisma.scenario.findFirst({
    where: { id: parsed.data.scenarioId, organizationId: session.organizationId },
  });
  if (!scenario) return NextResponse.json({ error: "Vaziyat topilmadi" }, { status: 404 });

  // Prevent double submission via unique check
  const existing = await prisma.attemptAnswer.findUnique({
    where: { attemptId_scenarioId: { attemptId: attempt.id, scenarioId: scenario.id } },
  });
  if (existing) {
    return NextResponse.json({
      alreadyAnswered: true,
      isCorrect: existing.isCorrect,
      earnedPoints: existing.earnedPoints,
      actualIsPhishing: scenario.isPhishing,
      explanation: scenario.explanation,
      redFlags: JSON.parse(scenario.redFlagsJson || "[]"),
    });
  }

  const isCorrect = parsed.data.selectedIsPhishing === scenario.isPhishing;
  const earnedPoints = isCorrect ? scenario.points : 0;

  await prisma.attemptAnswer.create({
    data: {
      attemptId: attempt.id,
      scenarioId: scenario.id,
      selectedIsPhishing: parsed.data.selectedIsPhishing,
      clickedRedFlag: parsed.data.clickedRedFlag || null,
      isCorrect,
      earnedPoints,
    },
  });

  const events = JSON.parse(attempt.telemetryEventsJson || "[]");
  events.push({
    type: "ANSWER_SUBMITTED",
    scenarioId: scenario.id,
    isCorrect,
    clickedRedFlag: parsed.data.clickedRedFlag || null,
    ts: new Date().toISOString(),
  });

  await prisma.attempt.update({
    where: { id: attempt.id },
    data: {
      currentQuestionIdx: parsed.data.currentQuestionIdx ?? attempt.currentQuestionIdx + 1,
      lastHeartbeatAt: new Date(),
      telemetryEventsJson: JSON.stringify(events),
    },
  });

  return NextResponse.json({
    isCorrect,
    earnedPoints,
    actualIsPhishing: scenario.isPhishing,
    explanation: scenario.explanation,
    redFlags: JSON.parse(scenario.redFlagsJson || "[]"),
    redFlagTarget: scenario.redFlagTarget,
  });
}
