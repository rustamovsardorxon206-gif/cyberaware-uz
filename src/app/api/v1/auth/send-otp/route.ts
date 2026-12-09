import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { generateOtpCode, hashOtp } from "@/lib/auth";
import { sendOtpEmail } from "@/lib/mailer";

const otpSchema = z.object({
  email: z.string().email(),
  purpose: z.enum(["REGISTER", "RESET_PASSWORD"]),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = otpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "To‘g‘ri email manzil kiriting" }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase().trim();
    const { purpose } = parsed.data;

    if (purpose === "RESET_PASSWORD") {
      const existing = await prisma.user.findUnique({ where: { email } });
      if (!existing) {
        return NextResponse.json({ error: "Bu email bilan hisob topilmadi" }, { status: 404 });
      }
    } else if (purpose === "REGISTER") {
      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) {
        return NextResponse.json({ error: "Bu email allaqachon ro‘yxatdan o‘tgan" }, { status: 409 });
      }
    }

    // 60-second cooldown check
    const recent = await prisma.verificationCode.findFirst({
      where: {
        email,
        purpose,
        createdAt: { gt: new Date(Date.now() - 60 * 1000) },
      },
      orderBy: { createdAt: "desc" },
    });
    if (recent) {
      return NextResponse.json(
        { error: "Kod yaqinda yuborilgan. 60 soniyadan keyin qayta urinib ko‘ring" },
        { status: 429 }
      );
    }

    const code = generateOtpCode();
    await prisma.verificationCode.create({
      data: {
        email,
        codeHash: hashOtp(code),
        purpose,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      },
    });

    const mailRes = await sendOtpEmail(email, code, purpose);
    return NextResponse.json({
      ok: true,
      message: mailRes.sent
        ? "6 xonali tasdiqlash kodi elektron pochtangizga yuborildi"
        : "SMTP ulanmagan (Demo rejim): tasdiqlash kodi yaratildi",
      devCode: process.env.NODE_ENV !== "production" || !mailRes.sent ? mailRes.devCode : undefined,
    });
  } catch {
    return NextResponse.json({ error: "Kod yuborishda xatolik" }, { status: 500 });
  }
}
