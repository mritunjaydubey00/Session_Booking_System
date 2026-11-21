import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { searchParams } = request.nextUrl;
  const search = searchParams.get("search")?.trim();
  const status = searchParams.get("status");
  try {
    const enquiries = await prisma.enquiry.findMany({
      where: {
        ...(status ? { status: status as "NEW"|"UNDER_REVIEW"|"APPROVED"|"REJECTED"|"CONSULTATION_BOOKED"|"COMPLETED" } : {}),
        ...(search ? { client: { OR: [{ fullName: { contains: search, mode: "insensitive" } }, { email: { contains: search, mode: "insensitive" } }] } } : {}),
      },
      include: { client: true, questionnaire: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(enquiries);
  } catch {
    return NextResponse.json({ error: "Enquiry records unavailable." }, { status: 503 });
  }
}
