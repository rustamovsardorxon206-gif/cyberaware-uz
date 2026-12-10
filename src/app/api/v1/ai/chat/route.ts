import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { askCyberAssistant } from "@/lib/gemini";

const chatSchema = z.object({
  question: z.string().trim().min(2).max(1500),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(1500),
      })
    )
    .max(8)
    .optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = chatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Savol kamida 2 ta belgidan iborat bo‘lishi kerak." },
        { status: 400 }
      );
    }

    const result = await askCyberAssistant(parsed.data.question, parsed.data.history);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "AI yordamchi bilan bog‘lanishda xatolik yuz berdi." },
      { status: 500 }
    );
  }
}
