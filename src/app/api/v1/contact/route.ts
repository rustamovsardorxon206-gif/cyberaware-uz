import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  contact: z.string().trim().min(3).max(160),
  subject: z.string().trim().max(160).optional(),
  message: z.string().trim().min(5).max(3000),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Iltimos, barcha maydonlarni to‘g‘ri to‘ldiring." },
        { status: 400 }
      );
    }

    const { name, contact, subject, message } = parsed.data;
    let emailed = false;

    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || "smtp.gmail.com",
          port: Number(process.env.SMTP_PORT || 587),
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        await transporter.sendMail({
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to: "rustamovsardorxon206@gmail.com",
          subject: `[CyberAware UZ] ${subject || "Yangi xabar"} — ${name}`,
          text: `Yuboruvchi: ${name}\nAloqa: ${contact}\nMavzu: ${subject || "-"}\n\nXabar:\n${message}`,
        });
        emailed = true;
      } catch (err) {
        console.error("[Contact Mail Error]", err);
      }
    }

    console.log(`[CyberAware Contact] From: ${name} (${contact}) | ${message.slice(0, 120)}`);
    return NextResponse.json({ ok: true, emailed });
  } catch {
    return NextResponse.json({ error: "Xabar yuborishda xatolik." }, { status: 500 });
  }
}
