import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const proctorSchema = z.object({
  event: z.enum([
    "HEARTBEAT",
    "TAB_SWITCH",
    "FULLSCREEN_EXIT",
    "OFFLINE_DETECTED",
    "DEVTOOLS_ATTEMPT",
    "SCREENSHOT_ATTEMPT",
    "CAMERA_SNAPSHOT",
    "CAMERA_DENIED",
  ]),
  remainingSeconds: z.number().int().min(0).optional(),
  currentQuestionIdx: z.number().int().min(0).optional(),
  cameraSnapshot: z.string().max(150000).optional(),
});

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Kirish talab etiladi" }, { status: 401 });

  const body = await req.json();
  const parsed = proctorSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Noto‘g‘ri proctoring hodisasi" }, { status: 400 });
  }

  const attempt = await prisma.attempt.findFirst({
    where: { id: params.id, userId: session.userId },
  });
  if (!attempt) return NextResponse.json({ error: "Urinish topilmadi" }, { status: 404 });
  if (attempt.status === "COMPLETED") {
    return NextResponse.json({ status: "COMPLETED" });
  }

  const events = JSON.parse(attempt.telemetryEventsJson || "[]");
  const nowIso = new Date().toISOString();
  const { event, remainingSeconds, currentQuestionIdx, cameraSnapshot } = parsed.data;

  let nextStatus = attempt.status;
  let tabSwitchCount = attempt.tabSwitchCount;
  let fullscreenExitCount = attempt.fullscreenExitCount;
  let offlinePauseCount = attempt.offlinePauseCount;

  if (event === "TAB_SWITCH") {
    tabSwitchCount += 1;
    events.push({ type: "TAB_SWITCH", count: tabSwitchCount, ts: nowIso });
    if (tabSwitchCount >= 3) {
      nextStatus = "LOCKED";
      events.push({ type: "AUTO_LOCKED_TAB_LIMIT", ts: nowIso });
    }
  } else if (event === "FULLSCREEN_EXIT") {
    fullscreenExitCount += 1;
    events.push({ type: "FULLSCREEN_EXIT", count: fullscreenExitCount, ts: nowIso });
  } else if (event === "OFFLINE_DETECTED") {
    offlinePauseCount += 1;
    nextStatus = "PAUSED_OFFLINE";
    events.push({ type: "PAUSED_FORCE_MAJEURE", remainingSeconds, ts: nowIso });
  } else if (
    event === "DEVTOOLS_ATTEMPT" ||
    event === "SCREENSHOT_ATTEMPT" ||
    event === "CAMERA_DENIED"
  ) {
    events.push({ type: event, ts: nowIso });
  }

  const validSnapshot =
    cameraSnapshot &&
    (cameraSnapshot.startsWith("data:image/jpeg;base64,") ||
      cameraSnapshot.startsWith("data:image/webp;base64,"))
      ? cameraSnapshot
      : undefined;

  const updated = await prisma.attempt.update({
    where: { id: attempt.id },
    data: {
      status: nextStatus,
      tabSwitchCount,
      fullscreenExitCount,
      offlinePauseCount,
      remainingSeconds: remainingSeconds ?? attempt.remainingSeconds,
      currentQuestionIdx: currentQuestionIdx ?? attempt.currentQuestionIdx,
      lastHeartbeatAt: new Date(),
      telemetryEventsJson: JSON.stringify(events),
      ...(validSnapshot
        ? { cameraSnapshot: validSnapshot, cameraUpdatedAt: new Date() }
        : {}),
    },
  });

  return NextResponse.json({
    status: updated.status,
    tabSwitchCount: updated.tabSwitchCount,
    fullscreenExitCount: updated.fullscreenExitCount,
    remainingSeconds: updated.remainingSeconds,
  });
}
