import { NextResponse } from "next/server";
import JSZip from "jszip";
import crypto from "crypto";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateAiCoachSummary } from "@/lib/gemini";

export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Kirish talab etiladi" }, { status: 401 });

  const attempt = await prisma.attempt.findFirst({
    where: { id: params.id, userId: session.userId },
    include: {
      campaign: true,
      user: true,
      answers: {
        include: {
          scenario: { include: { topic: true } },
        },
      },
    },
  });

  if (!attempt) return NextResponse.json({ error: "Urinish topilmadi" }, { status: 404 });

  const earnedPoints = attempt.answers.reduce((acc, a) => acc + a.earnedPoints, 0);
  const maxPoints = attempt.maxPoints || attempt.answers.reduce((acc, a) => acc + a.scenario.points, 0) || 1;
  const scorePercent = Math.round((earnedPoints / maxPoints) * 100);

  // Group accuracy by topic
  const topicStatsMap = new Map<string, { topic: string; correct: number; total: number }>();
  const mistakes: string[] = [];

  for (const ans of attempt.answers) {
    const tName = ans.scenario.topic.nameUz;
    const prev = topicStatsMap.get(tName) || { topic: tName, correct: 0, total: 0 };
    prev.total += 1;
    if (ans.isCorrect) prev.correct += 1;
    else mistakes.push(`${tName}: ${ans.scenario.title}`);
    topicStatsMap.set(tName, prev);
  }

  const topicBreakdown = Array.from(topicStatsMap.values()).map((t) => ({
    topic: t.topic,
    correct: t.correct,
    total: t.total,
    accuracy: t.total > 0 ? Math.round((t.correct / t.total) * 100) : 0,
  }));

  const weakTopics = topicBreakdown
    .filter((t) => t.accuracy < 75)
    .sort((a, b) => a.accuracy - b.accuracy);

  const aiCoachSummary = await generateAiCoachSummary(
    `${attempt.user.firstName} ${attempt.user.lastName}`,
    scorePercent,
    weakTopics,
    mistakes
  );

  // Compress full telemetry audit log into ZIP (base64) to save storage
  const events = JSON.parse(attempt.telemetryEventsJson || "[]");
  events.push({ type: "ATTEMPT_COMPLETED", scorePercent, ts: new Date().toISOString() });

  const zip = new JSZip();
  zip.file(
    "audit_report.json",
    JSON.stringify(
      {
        attemptId: attempt.id,
        employee: `${attempt.user.firstName} ${attempt.user.lastName}`,
        email: attempt.user.email,
        ipAddress: attempt.ipAddress,
        deviceInfo: attempt.deviceInfo,
        campaign: attempt.campaign.title,
        scorePercent,
        tabSwitchCount: attempt.tabSwitchCount,
        fullscreenExitCount: attempt.fullscreenExitCount,
        offlinePauseCount: attempt.offlinePauseCount,
        topicBreakdown,
        events,
      },
      null,
      2
    )
  );
  const telemetryZipBase64 = await zip.generateAsync({ type: "base64", compression: "DEFLATE" });

  const certificateCode =
    scorePercent >= attempt.campaign.passingScore
      ? attempt.certificateCode || `CERT-2026-${crypto.randomInt(100000, 999999)}`
      : null;

  await prisma.attempt.update({
    where: { id: attempt.id },
    data: {
      status: "COMPLETED",
      scorePercent,
      earnedPoints,
      maxPoints,
      aiCoachSummary,
      certificateCode,
      telemetryEventsJson: JSON.stringify(events),
      telemetryZipBase64,
      completedAt: new Date(),
    },
  });

  return NextResponse.json({
    scorePercent,
    earnedPoints,
    maxPoints,
    passed: scorePercent >= attempt.campaign.passingScore,
    passingScore: attempt.campaign.passingScore,
    topicBreakdown,
    weakTopics,
    aiCoachSummary,
    certificateCode,
  });
}
