import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: { code: string } }) {
  const attempt = await prisma.attempt.findUnique({
    where: { certificateCode: params.code },
    include: {
      user: {
        select: {
          firstName: true,
          lastName: true,
          department: true,
          position: true,
          organization: { select: { name: true } },
        },
      },
      campaign: { select: { title: true, passingScore: true } },
    },
  });

  if (!attempt || attempt.status !== "COMPLETED") {
    return NextResponse.json({ error: "Sertifikat topilmadi" }, { status: 404 });
  }

  return NextResponse.json({
    valid: true,
    certificateCode: attempt.certificateCode,
    fullName: `${attempt.user.firstName} ${attempt.user.lastName}`,
    organization: attempt.user.organization.name,
    department: attempt.user.department,
    position: attempt.user.position,
    campaignTitle: attempt.campaign.title,
    scorePercent: attempt.scorePercent,
    completedAt: attempt.completedAt,
  });
}
