import nodemailer from "nodemailer";

export async function sendOtpEmail(
  to: string,
  code: string,
  purpose: "REGISTER" | "RESET_PASSWORD"
): Promise<{ sent: boolean; devCode?: string }> {
  const subject =
    purpose === "REGISTER"
      ? "CyberLearn — Ro‘yxatdan o‘tish tasdiqlash kodi"
      : "CyberLearn — Parolni tiklash kodi";

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; background:#0B1220; color:#F8FAFC; padding:32px; border-radius:16px; max-width:480px; margin:0 auto;">
      <h2 style="color:#22D3EE; margin:0 0 12px;">CyberLearn Security Portal</h2>
      <p style="color:#CBD5E1; font-size:14px; line-height:1.6;">
        ${
          purpose === "REGISTER"
            ? "Tashkilot kiberxavfsizlik portalida ro‘yxatdan o‘tishni yakunlash uchun quyidagi 6 xonali kodni kiriting:"
            : "Parolingizni tiklash uchun quyidagi 6 xonali tasdiqlash kodini kiriting:"
        }
      </p>
      <div style="background:#111C2E; border:1px solid #22D3EE; border-radius:12px; padding:18px; text-align:center; margin:20px 0;">
        <span style="font-size:32px; font-weight:700; letter-spacing:8px; color:#22D3EE;">${code}</span>
      </div>
      <p style="color:#94A3B8; font-size:12px;">Kod 5 daqiqa davomida amal qiladi. Agar bu so‘rovni siz yubormagan bo‘lsangiz, ushbu xatni e’tiborsiz qoldiring.</p>
    </div>
  `;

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
        to,
        subject,
        html,
      });
      return { sent: true };
    } catch (error) {
      console.error("[Mailer Error]", error);
    }
  }

  console.log(`\n[CyberLearn OTP] To: ${to} | Purpose: ${purpose} | Code: ${code}\n`);
  return { sent: false, devCode: code };
}
