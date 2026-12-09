import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashOtp, hashPassword, setSessionCookie } from "@/lib/auth";

const registerSchema = z.object({
  token: z.string().min(3),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  birthDate: z.string().min(4),
  region: z.string().min(2),
  district: z.string().min(2),
  department: z.string().min(2),
  position: z.string().min(2),
  phone: z.string().min(9),
  email: z.string().email(),
  password: z.string().min(8, "Parol kamida 8 ta belgidan iborat bo‘lishi kerak"),
  otpCode: z.string().length(6, "6 xonali kodni kiriting"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Barcha maydonlarni to‘g‘ri to‘ldiring" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const email = data.email.toLowerCase().trim();

    const invite = await prisma.inviteLink.findUnique({
      where: { token: data.token },
      include: { organization: true, group: true },
    });

    if (!invite || !invite.isActive) {
      return NextResponse.json({ error: "Taklif havolasi faol emas yoki topilmadi" }, { status: 404 });
    }
    if (invite.expiresAt && invite.expiresAt < new Date()) {
      return NextResponse.json({ error: "Taklif havolasining amal qilish muddati tugagan" }, { status: 410 });
    }
    if (invite.usedCount >= invite.maxUses) {
      return NextResponse.json({ error: "Ushbu havola bo‘yicha xodimlar limiti to‘lgan" }, { status: 410 });
    }
    if (invite.allowedDomain && !email.endsWith(`@${invite.allowedDomain.toLowerCase()}`)) {
      return NextResponse.json(
        { error: `Faqat @${invite.allowedDomain} domenidagi pochta orqali kirish mumkin` },
        { status: 403 }
      );
    }

    // Verify OTP
    const otpRec = await prisma.verificationCode.findFirst({
      where: {
        email,
        purpose: "REGISTER",
        usedAt: null,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: "desc" },
    });

    if (!otpRec) {
      return NextResponse.json({ error: "Tasdiqlash kodi muddati tugagan yoki topilmadi" }, { status: 400 });
    }
    if (otpRec.attempts >= 5) {
      return NextResponse.json({ error: "Juda ko‘p noto‘g‘ri urinish. Yangi kod so‘rang" }, { status: 429 });
    }
    if (otpRec.codeHash !== hashOtp(data.otpCode)) {
      await prisma.verificationCode.update({
        where: { id: otpRec.id },
        data: { attempts: { increment: 1 } },
      });
      return NextResponse.json({ error: "Tasdiqlash kodi noto‘g‘ri" }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "Bu email allaqachon ro‘yxatdan o‘tgan" }, { status: 409 });
    }

    const passwordHash = await hashPassword(data.password);

    const user = await prisma.$transaction(async (tx) => {
      await tx.verificationCode.update({
        where: { id: otpRec.id },
        data: { usedAt: new Date() },
      });

      const created = await tx.user.create({
        data: {
          email,
          passwordHash,
          firstName: data.firstName.trim(),
          lastName: data.lastName.trim(),
          birthDate: data.birthDate,
          region: data.region,
          district: data.district,
          department: data.department,
          position: data.position.trim(),
          phone: data.phone.trim(),
          role: "EMPLOYEE",
          emailVerifiedAt: new Date(),
          organizationId: invite.organizationId,
        },
      });

      await tx.groupMember.create({
        data: { groupId: invite.groupId, userId: created.id },
      });

      await tx.inviteLink.update({
        where: { id: invite.id },
        data: { usedCount: { increment: 1 } },
      });

      return created;
    });

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      role: user.role,
      organizationId: user.organizationId,
      fullName: `${user.firstName} ${user.lastName}`.trim(),
    });

    return NextResponse.json({
      ok: true,
      redirectUrl: invite.campaignId ? `/learning/${invite.campaignId}` : "/learning",
    });
  } catch (err) {
    console.error("[Register Invite Error]", err);
    return NextResponse.json({ error: "Ro‘yxatdan o‘tishda xatolik" }, { status: 500 });
  }
}
