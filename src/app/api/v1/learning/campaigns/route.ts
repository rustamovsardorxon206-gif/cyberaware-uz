import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Kirish talab etiladi" }, { status: 401 });

  const memberships = await prisma.groupMember.findMany({
    where: { userId: session.userId },
    select: { groupId: true },
  });
  const groupIds = memberships.map((m) => m.groupId);

  const campaigns = await prisma.campaign.findMany({
    where: {
      organizationId: session.organizationId,
      groupId: { in: groupIds },
      status: "ACTIVE",
    },
    include: {
      group: { select: { name: true } },
      _count: { select: { scenarios: true } },
      attempts: {
        where: { userId: session.userId },
        select: {
          id: true,
          status: true,
          scorePercent: true,
          earnedPoints: true,
          maxPoints: true,
          remainingSeconds: true,
          tabSwitchCount: true,
          certificateCode: true,
          aiCoachSummary: true,
          completedAt: true,
          _count: { select: { answers: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    campaigns: campaigns.map((c) => ({
      id: c.id,
      title: c.title,
      description: c.description,
      groupName: c.group.name,
      durationMinutes: c.durationMinutes,
      passingScore: c.passingScore,
      scenarioCount: c._count.scenarios,
      attempt: c.attempts[0] || null,
    })),
  });
}
