import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { verifyPassword, setSessionCookie } from "@/lib/auth";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Ma’lumotlar noto‘g‘ri" }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase().trim();
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.isActive || (user.role !== "MANAGER" && user.role !== "SUPER_ADMIN")) {
      return NextResponse.json({ error: "Administrator ruxsati yo‘q yoki parol xato" }, { status: 403 });
    }

    const ok = await verifyPassword(parsed.data.password, user.passwordHash);
    if (!ok) {
      return NextResponse.json({ error: "Administrator ruxsati yo‘q yoki parol xato" }, { status: 403 });
    }

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      role: user.role,
      organizationId: user.organizationId,
      fullName: `${user.firstName} ${user.lastName}`.trim(),
    });

    return NextResponse.json({ ok: true, role: user.role });
  } catch {
    return NextResponse.json({ error: "Server xatoligi" }, { status: 500 });
  }
}
