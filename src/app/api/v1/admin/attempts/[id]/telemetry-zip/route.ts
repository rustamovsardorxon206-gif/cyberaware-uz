import { NextResponse } from "next/server";
import JSZip from "jszip";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });

  const attempt = await prisma.attempt.findFirst({
    where: { id: params.id, campaign: { organizationId: admin.organizationId } },
    include: { user: { select: { email: true, firstName: true, lastName: true } } },
  });
  if (!attempt) return NextResponse.json({ error: "Topilmadi" }, { status: 404 });

  let zipBuffer: Buffer;
  if (attempt.telemetryZipBase64) {
    zipBuffer = Buffer.from(attempt.telemetryZipBase64, "base64");
  } else {
    const zip = new JSZip();
    zip.file(
      "live_telemetry.json",
      JSON.stringify(
        {
          attemptId: attempt.id,
          user: attempt.user,
          ipAddress: attempt.ipAddress,
          deviceInfo: attempt.deviceInfo,
          status: attempt.status,
          events: JSON.parse(attempt.telemetryEventsJson || "[]"),
        },
        null,
        2
      )
    );
    zipBuffer = await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
  }

  return new NextResponse(new Uint8Array(zipBuffer), {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="audit-${attempt.id}.zip"`,
    },
  });
}
