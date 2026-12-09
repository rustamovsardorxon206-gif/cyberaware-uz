import { NextResponse } from "next/server";
import { z } from "zod";
import { askCyberAssistant } from "@/lib/gemini";

const schema = z.object({
  message: z.string().trim().min(2, "Savol kamida 2 ta belgi bo‘lsin").max(600),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Savol matni noto‘g‘ri" },
        { status: 400 }
      );
    }

    const result = await askCyberAssistant(parsed.data.message);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "AI Yordamchi vaqtincha javob bermadi" }, { status: 500 });
  }
}
