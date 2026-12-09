import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });

  const attempt = await prisma.attempt.findFirst({
    where: { id: params.id, campaign: { organizationId: admin.organizationId } },
  });
  if (!attempt) return NextResponse.json({ error: "Urinish topilmadi" }, { status: 404 });

  const events = JSON.parse(attempt.telemetryEventsJson || "[]");
  events.push({ type: "UNLOCKED_BY_ADMIN", adminEmail: admin.email, ts: new Date().toISOString() });

  const updated = await prisma.attempt.update({
    where: { id: attempt.id },
    data: {
      status: "IN_PROGRESS",
      tabSwitchCount: 0,
      lastHeartbeatAt: new Date(),
      telemetryEventsJson: JSON.stringify(events),
    },
  });

  return NextResponse.json({ ok: true, status: updated.status });
}
