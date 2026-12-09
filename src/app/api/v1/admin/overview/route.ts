import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });

  const orgId = admin.organizationId;

  const [org, employees, groups, topics, scenarios, campaigns, invites, attempts] =
    await Promise.all([
      prisma.organization.findUnique({ where: { id: orgId } }),
      prisma.user.findMany({
        where: { organizationId: orgId, role: "EMPLOYEE" },
        include: {
          groupMembers: { include: { group: { select: { id: true, name: true } } } },
          attempts: {
            select: {
              id: true,
              status: true,
              scorePercent: true,
              tabSwitchCount: true,
              completedAt: true,
              certificateCode: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.group.findMany({
        where: { organizationId: orgId },
        include: { _count: { select: { members: true, campaigns: true } } },
        orderBy: { createdAt: "desc" },
      }),
      prisma.topic.findMany({ where: { organizationId: orgId } }),
      prisma.scenario.findMany({
        where: { organizationId: orgId },
        include: { topic: { select: { id: true, code: true, nameUz: true } } },
        orderBy: { createdAt: "desc" },
      }),
      prisma.campaign.findMany({
        where: { organizationId: orgId },
        include: {
          group: { select: { id: true, name: true } },
          _count: { select: { scenarios: true, attempts: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.inviteLink.findMany({
        where: { organizationId: orgId },
        include: {
          group: { select: { name: true } },
          campaign: { select: { title: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.attempt.findMany({
        where: { campaign: { organizationId: orgId } },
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
          campaign: { select: { title: true } },
          answers: {
            include: {
              scenario: { include: { topic: { select: { id: true, code: true, nameUz: true } } } },
            },
          },
        },
        orderBy: { lastHeartbeatAt: "desc" },
      }),
    ]);

  const completedAttempts = attempts.filter((a) => a.status === "COMPLETED");
  const avgScore =
    completedAttempts.length > 0
      ? Math.round(
          completedAttempts.reduce((acc, a) => acc + a.scorePercent, 0) / completedAttempts.length
        )
      : 0;

  // Topic Accuracy
  const topicAgg = new Map<string, { code: string; nameUz: string; correct: number; total: number }>();
  for (const t of topics) {
    topicAgg.set(t.code, { code: t.code, nameUz: t.nameUz, correct: 0, total: 0 });
  }

  // Risk Heatmap: department -> topicCode -> { correct, total }
  const heatmapMap = new Map<string, Record<string, { correct: number; total: number }>>();

  for (const att of completedAttempts) {
    const dept = att.user.department || "Boshqa";
    if (!heatmapMap.has(dept)) heatmapMap.set(dept, {});
    const deptRow = heatmapMap.get(dept)!;

    for (const ans of att.answers) {
      const tCode = ans.scenario.topic.code;
      const tItem = topicAgg.get(tCode);
      if (tItem) {
        tItem.total += 1;
        if (ans.isCorrect) tItem.correct += 1;
      }
      if (!deptRow[tCode]) deptRow[tCode] = { correct: 0, total: 0 };
      deptRow[tCode].total += 1;
      if (ans.isCorrect) deptRow[tCode].correct += 1;
    }
  }

  const topicStats = Array.from(topicAgg.values())
    .map((t) => {
      const accuracy = t.total > 0 ? Math.round((t.correct / t.total) * 100) : 0;
      const status =
        accuracy < 70 ? "Qayta o‘rgatish kerak" : accuracy < 85 ? "Yaxshilash kerak" : "Yaxshi";
      return { ...t, accuracy, status };
    })
    .sort((a, b) => a.accuracy - b.accuracy);

  const riskHeatmap = Array.from(heatmapMap.entries()).map(([department, cells]) => ({
    department,
    scores: topics.map((t) => {
      const c = cells[t.code];
      return {
        topicCode: t.code,
        topicName: t.nameUz,
        accuracy: c && c.total > 0 ? Math.round((c.correct / c.total) * 100) : null,
      };
    }),
  }));

  return NextResponse.json({
    organization: org,
    kpis: {
      totalEmployees: employees.length,
      activeCampaigns: campaigns.filter((c) => c.status === "ACTIVE").length,
      completedCount: completedAttempts.length,
      completionRate:
        employees.length > 0 ? Math.round((completedAttempts.length / employees.length) * 100) : 0,
      avgScore,
      lockedCount: attempts.filter((a) => a.status === "LOCKED").length,
    },
    topicStats,
    riskHeatmap,
    topics,
    employees,
    groups,
    campaigns,
    scenarios,
    invites,
    recentActivity: completedAttempts.slice(0, 8).map((a) => ({
      id: a.id,
      fullName: `${a.user.firstName} ${a.user.lastName}`,
      department: a.user.department,
      campaignTitle: a.campaign.title,
      scorePercent: a.scorePercent,
      completedAt: a.completedAt,
      tabSwitchCount: a.tabSwitchCount,
    })),
  });
}
