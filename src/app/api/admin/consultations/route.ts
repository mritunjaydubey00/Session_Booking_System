import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const consultations = await prisma.consultation.findMany({ include: { client: true, enquiry: true, reports: true }, orderBy: { scheduledAt: "desc" } });
    return NextResponse.json(consultations);
  } catch { return NextResponse.json({ error: "Consultations unavailable." }, { status: 503 }); }
}

export async function POST(request: NextRequest) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json();
    if (!body.clientId || !body.scheduledAt || Number.isNaN(Date.parse(body.scheduledAt))) return NextResponse.json({ error: "Client and valid scheduled date are required." }, { status: 400 });
    const consultation = await prisma.consultation.create({ data: { clientId: body.clientId, enquiryId: body.enquiryId || null, scheduledAt: new Date(body.scheduledAt), meetLink: body.meetLink || null, followUpRequired: Boolean(body.followUpRequired), followUpNotes: body.followUpNotes || null } });
    if (body.enquiryId) await prisma.enquiry.update({ where: { id: body.enquiryId }, data: { status: "CONSULTATION_BOOKED" } });
    return NextResponse.json(consultation, { status: 201 });
  } catch { return NextResponse.json({ error: "Could not create consultation." }, { status: 503 }); }
}
