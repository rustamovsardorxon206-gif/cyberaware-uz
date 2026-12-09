import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });

  const attempts = await prisma.attempt.findMany({
    where: { campaign: { organizationId: admin.organizationId } },
    include: {
      user: true,
      campaign: true,
    },
    orderBy: { completedAt: "desc" },
  });

  const header = "F.I.Sh.,Email,Bo'lim,Viloyat,Kampaniya,Holat,Ball (%),Tab Switch,IP Manzil,Sertifikat\n";
  const rows = attempts
    .map((a) =>
      [
        `"${a.user.firstName} ${a.user.lastName}"`,
        a.user.email,
        `"${a.user.department || ""}"`,
        `"${a.user.region || ""}"`,
        `"${a.campaign.title}"`,
        a.status,
        a.scorePercent,
        a.tabSwitchCount,
        a.ipAddress || "",
        a.certificateCode || "",
      ].join(",")
    )
    .join("\n");

  return new NextResponse("\uFEFF" + header + rows, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="cyberlearn-p25-hisobot.csv"',
    },
  });
}
