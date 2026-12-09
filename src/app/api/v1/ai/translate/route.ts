import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { translateScenarioWithGemini } from "@/lib/gemini";

const schema = z.object({
  scenarioIds: z.array(z.string()).min(1).max(15),
  targetLang: z.enum(["ru", "en"]),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Kirish talab etiladi" }, { status: 401 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Tarjima parametrlari noto‘g‘ri" }, { status: 400 });
  }

  const scenarios = await prisma.scenario.findMany({
    where: {
      id: { in: parsed.data.scenarioIds },
      organizationId: session.organizationId,
    },
  });

  const results: Record<string, unknown> = {};
  for (const s of scenarios) {
    const cached = JSON.parse(s.translationsJson || "{}");
    if (cached[parsed.data.targetLang]) {
      results[s.id] = cached[parsed.data.targetLang];
      continue;
    }

    const translated = await translateScenarioWithGemini(
      {
        title: s.title,
        subject: s.subject,
        body: s.body,
        linkText: s.linkText,
        explanation: s.explanation,
        redFlags: JSON.parse(s.redFlagsJson || "[]"),
      },
      parsed.data.targetLang
    );

    if (translated) {
      cached[parsed.data.targetLang] = translated;
      await prisma.scenario.update({
        where: { id: s.id },
        data: { translationsJson: JSON.stringify(cached) },
      });
      results[s.id] = translated;
    }
  }

  return NextResponse.json({
    targetLang: parsed.data.targetLang,
    translations: results,
    aiConfigured: Boolean(process.env.GEMINI_API_KEY),
  });
}
