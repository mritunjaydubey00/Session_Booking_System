import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const statusValues = ["NEW","UNDER_REVIEW","APPROVED","REJECTED","CONSULTATION_BOOKED","COMPLETED"];

export async function GET(_: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await context.params;
  try {
    const enquiry = await prisma.enquiry.findUnique({ where: { id }, include: { client: true, questionnaire: true, notes: { include: { author: true }, orderBy: { createdAt: "desc" } }, consultation: true } });
    if (!enquiry) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(enquiry);
  } catch { return NextResponse.json({ error: "Record unavailable." }, { status: 503 }); }
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await context.params;
  try {
    const body = await request.json();
    if (body.status && !statusValues.includes(body.status)) return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    if (typeof body.note === "string" && body.note.trim()) {
      await prisma.internalNote.create({ data: { enquiryId: id, authorId: String(session.sub), content: body.note.trim().slice(0, 5000) } });
    }
    const enquiry = await prisma.enquiry.update({ where: { id }, data: body.status ? { status: body.status } : {}, include: { client: true, questionnaire: true, notes: { include: { author: true }, orderBy: { createdAt: "desc" } } } });
    return NextResponse.json(enquiry);
  } catch { return NextResponse.json({ error: "Update failed." }, { status: 503 }); }
}

export async function DELETE(_: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await context.params;
  try { await prisma.enquiry.delete({ where: { id } }); return NextResponse.json({ ok: true }); } catch { return NextResponse.json({ error: "Delete failed." }, { status: 503 }); }
}
