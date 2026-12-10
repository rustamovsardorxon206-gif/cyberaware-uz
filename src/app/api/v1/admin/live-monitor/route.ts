import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });

  const attempts = await prisma.attempt.findMany({
    where: { campaign: { organizationId: admin.organizationId } },
    include: {
      user: {
        select: {
          firstName: true,
          lastName: true,
          email: true,
          department: true,
          region: true,
        },
      },
      campaign: {
        select: {
          title: true,
          _count: { select: { scenarios: true } },
        },
      },
      _count: { select: { answers: true } },
    },
    orderBy: { lastHeartbeatAt: "desc" },
    take: 50,
  });

  const now = Date.now();
  return NextResponse.json({
    attempts: attempts.map((a) => {
      const secondsSinceBeat = Math.floor((now - new Date(a.lastHeartbeatAt).getTime()) / 1000);
      const isOnline = a.status === "IN_PROGRESS" && secondsSinceBeat < 45;
      return {
        id: a.id,
        fullName: `${a.user.firstName} ${a.user.lastName}`,
        email: a.user.email,
        department: a.user.department,
        region: a.user.region,
        campaignTitle: a.campaign.title,
        totalScenarios: a.campaign._count.scenarios,
        answeredCount: a._count.answers,
        currentQuestionIdx: a.currentQuestionIdx,
        status: a.status,
        isOnline,
        remainingSeconds: a.remainingSeconds,
        tabSwitchCount: a.tabSwitchCount,
        fullscreenExitCount: a.fullscreenExitCount,
        offlinePauseCount: a.offlinePauseCount,
        scorePercent: a.scorePercent,
        ipAddress: a.ipAddress,
        deviceInfo: a.deviceInfo,
        hasTelemetryZip: Boolean(a.telemetryZipBase64),
        cameraSnapshot: a.cameraSnapshot,
        cameraUpdatedAt: a.cameraUpdatedAt,
        lastHeartbeatAt: a.lastHeartbeatAt,
      };
    }),
  });
}
