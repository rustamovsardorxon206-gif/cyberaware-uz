import { NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";
import QRCode from "qrcode";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const createInviteSchema = z.object({
  title: z.string().min(2),
  organizationName: z.string().optional(),
  groupName: z.string().min(2).optional(),
  groupId: z.string().optional(),
  campaignId: z.string().optional().nullable(),
  maxUses: z.number().int().min(1).max(5000).default(50),
  expiresInDays: z.number().int().min(1).max(365).default(14),
  allowedDomain: z.string().optional().nullable(),
});

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });

  const body = await req.json();
  const parsed = createInviteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Taklif havolasi parametrlari noto‘g‘ri" }, { status: 400 });
  }

  const d = parsed.data;
  let targetGroupId = d.groupId;

  // Create a new group on the fly if groupName provided (e.g., "Toshkent shahar hokimiyati")
  if (!targetGroupId && d.groupName) {
    const newGroup = await prisma.group.create({
      data: {
        name: d.organizationName ? `${d.organizationName} — ${d.groupName}` : d.groupName,
        description: d.title,
        organizationId: admin.organizationId,
      },
    });
    targetGroupId = newGroup.id;
  }

  if (!targetGroupId) {
    return NextResponse.json({ error: "Guruh tanlang yoki yangi jamoa nomini kiriting" }, { status: 400 });
  }

  const slugBase = (d.groupName || d.title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 20);
  const token = `${slugBase || "invite"}-${crypto.randomBytes(3).toString("hex")}`;

  const invite = await prisma.inviteLink.create({
    data: {
      token,
      title: d.title,
      organizationId: admin.organizationId,
      groupId: targetGroupId,
      campaignId: d.campaignId || null,
      maxUses: d.maxUses,
      allowedDomain: d.allowedDomain?.trim() || null,
      expiresAt: new Date(Date.now() + d.expiresInDays * 24 * 3600 * 1000),
      createdById: admin.userId,
    },
    include: {
      group: { select: { name: true } },
      campaign: { select: { title: true } },
    },
  });

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const inviteUrl = `${baseUrl}/invite/${invite.token}`;
  const qrDataUrl = await QRCode.toDataURL(inviteUrl, { width: 240, margin: 1 });

  return NextResponse.json({ invite, inviteUrl, qrDataUrl });
}

export async function PATCH(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });

  const { id, isActive } = await req.json();
  const updated = await prisma.inviteLink.updateMany({
    where: { id, organizationId: admin.organizationId },
    data: { isActive: Boolean(isActive) },
  });

  return NextResponse.json({ ok: updated.count > 0 });
}
