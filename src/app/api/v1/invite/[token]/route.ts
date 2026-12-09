import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: { token: string } }) {
  const invite = await prisma.inviteLink.findUnique({
    where: { token: params.token },
    include: {
      organization: { select: { name: true } },
      group: { select: { name: true } },
      campaign: { select: { id: true, title: true, durationMinutes: true } },
    },
  });

  if (!invite || !invite.isActive) {
    return NextResponse.json({ error: "Taklif havolasi faol emas yoki topilmadi" }, { status: 404 });
  }
  if (invite.expiresAt && invite.expiresAt < new Date()) {
    return NextResponse.json({ error: "Havola muddati tugagan" }, { status: 410 });
  }
  if (invite.usedCount >= invite.maxUses) {
    return NextResponse.json({ error: "Ushbu havola limiti to‘lgan" }, { status: 410 });
  }

  return NextResponse.json({
    token: invite.token,
    title: invite.title,
    organizationName: invite.organization.name,
    groupName: invite.group.name,
    campaignTitle: invite.campaign?.title || null,
    allowedDomain: invite.allowedDomain,
    remainingSlots: Math.max(0, invite.maxUses - invite.usedCount),
  });
}
