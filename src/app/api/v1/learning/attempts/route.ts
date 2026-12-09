import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession, getClientIp } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const startSchema = z.object({
  campaignId: z.string().min(1),
  deviceInfo: z.string().optional(),
});

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Kirish talab etiladi" }, { status: 401 });

  const body = await req.json();
  const parsed = startSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "campaignId talab etiladi" }, { status: 400 });
  }

  const campaign = await prisma.campaign.findFirst({
    where: {
      id: parsed.data.campaignId,
      organizationId: session.organizationId,
    },
    include: {
      scenarios: {
        include: {
          scenario: {
            include: { topic: true },
          },
        },
        orderBy: { orderIndex: "asc" },
      },
    },
  });

  if (!campaign) {
    return NextResponse.json({ error: "Kampaniya topilmadi" }, { status: 404 });
  }

  const ip = getClientIp(req);
  const ua = parsed.data.deviceInfo || req.headers.get("user-agent")?.slice(0, 120) || "Unknown";

  let attempt = await prisma.attempt.findUnique({
    where: { campaignId_userId: { campaignId: campaign.id, userId: session.userId } },
    include: { answers: true },
  });

  if (!attempt) {
    const orderedIds = campaign.randomizeOrder
      ? shuffle(campaign.scenarios.map((cs) => cs.scenarioId))
      : campaign.scenarios.map((cs) => cs.scenarioId);
    const maxPoints = campaign.scenarios.reduce((acc, cs) => acc + cs.scenario.points, 0);

    attempt = await prisma.attempt.create({
      data: {
        campaignId: campaign.id,
        userId: session.userId,
        status: "IN_PROGRESS",
        remainingSeconds: campaign.durationMinutes * 60,
        scenarioOrderJson: JSON.stringify(orderedIds),
        maxPoints,
        deviceInfo: ua,
        ipAddress: ip,
        telemetryEventsJson: JSON.stringify([
          { type: "ATTEMPT_STARTED", ts: new Date().toISOString(), ip, device: ua },
        ]),
      },
      include: { answers: true },
    });
  } else if (attempt.status === "PAUSED_OFFLINE") {
    // Auto-resume from force-majeure pause (up to 2 times; 3+ requires admin unlock)
    if (attempt.offlinePauseCount <= 2) {
      const events = JSON.parse(attempt.telemetryEventsJson || "[]");
      events.push({ type: "RESUMED_AFTER_OFFLINE", ts: new Date().toISOString(), ip });
      attempt = await prisma.attempt.update({
        where: { id: attempt.id },
        data: {
          status: "IN_PROGRESS",
          lastHeartbeatAt: new Date(),
          telemetryEventsJson: JSON.stringify(events),
        },
        include: { answers: true },
      });
    }
  }

  const order: string[] = JSON.parse(attempt.scenarioOrderJson || "[]");
  const scenarioMap = new Map(campaign.scenarios.map((cs) => [cs.scenarioId, cs.scenario]));
  const answerMap = new Map(attempt.answers.map((a) => [a.scenarioId, a]));

  // CRITICAL SECURITY: NEVER return isPhishing or explanation for unanswered scenarios!
  const sanitizedScenarios = order
    .map((id) => scenarioMap.get(id))
    .filter(Boolean)
    .map((sc) => {
      const s = sc!;
      const answered = answerMap.get(s.id);
      const translations = JSON.parse(s.translationsJson || "{}");
      return {
        id: s.id,
        topicId: s.topicId,
        topicNameUz: s.topic.nameUz,
        topicNameRu: s.topic.nameRu,
        topicNameEn: s.topic.nameEn,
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
        imageData: s.imageData,
        translations,
        answered: answered
          ? {
              selectedIsPhishing: answered.selectedIsPhishing,
              clickedRedFlag: answered.clickedRedFlag,
              isCorrect: answered.isCorrect,
              earnedPoints: answered.earnedPoints,
              actualIsPhishing: s.isPhishing,
              explanation: s.explanation,
              redFlags: JSON.parse(s.redFlagsJson || "[]"),
            }
          : null,
      };
    });

  return NextResponse.json({
    attempt: {
      id: attempt.id,
      status: attempt.status,
      remainingSeconds: attempt.remainingSeconds,
      tabSwitchCount: attempt.tabSwitchCount,
      fullscreenExitCount: attempt.fullscreenExitCount,
      offlinePauseCount: attempt.offlinePauseCount,
      scorePercent: attempt.scorePercent,
      earnedPoints: attempt.earnedPoints,
      maxPoints: attempt.maxPoints,
      certificateCode: attempt.certificateCode,
      aiCoachSummary: attempt.aiCoachSummary,
      ipAddress: attempt.ipAddress || ip,
    },
    campaign: {
      id: campaign.id,
      title: campaign.title,
      durationMinutes: campaign.durationMinutes,
      passingScore: campaign.passingScore,
    },
    scenarios: sanitizedScenarios,
  });
}
