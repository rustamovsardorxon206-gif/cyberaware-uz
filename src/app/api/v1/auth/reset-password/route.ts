import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashOtp, hashPassword } from "@/lib/auth";

const resetSchema = z.object({
  email: z.string().email(),
  otpCode: z.string().length(6),
  newPassword: z.string().min(8, "Yangi parol kamida 8 ta belgidan iborat bo‘lsin"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = resetSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Ma’lumotlar noto‘g‘ri" },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase().trim();
    const otpRec = await prisma.verificationCode.findFirst({
      where: {
        email,
        purpose: "RESET_PASSWORD",
        usedAt: null,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: "desc" },
    });

    if (!otpRec) {
      return NextResponse.json({ error: "Kod muddati tugagan yoki topilmadi" }, { status: 400 });
    }
    if (otpRec.attempts >= 5) {
      return NextResponse.json({ error: "Urinishlar limiti tugadi. Yangi kod so‘rang" }, { status: 429 });
    }
    if (otpRec.codeHash !== hashOtp(parsed.data.otpCode)) {
      await prisma.verificationCode.update({
        where: { id: otpRec.id },
        data: { attempts: { increment: 1 } },
      });
      return NextResponse.json({ error: "Tasdiqlash kodi noto‘g‘ri" }, { status: 400 });
    }

    const newHash = await hashPassword(parsed.data.newPassword);
    await prisma.$transaction([
      prisma.verificationCode.update({ where: { id: otpRec.id }, data: { usedAt: new Date() } }),
      prisma.user.update({ where: { email }, data: { passwordHash: newHash } }),
    ]);

    return NextResponse.json({ ok: true, message: "Parol muvaffaqiyatli yangilandi" });
  } catch {
    return NextResponse.json({ error: "Parolni tiklashda xatolik" }, { status: 500 });
  }
}
