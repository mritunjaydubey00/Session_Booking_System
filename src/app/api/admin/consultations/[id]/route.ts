import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await context.params;
  try {
    const body = await request.json();
    const consultation = await prisma.consultation.update({ where: { id }, data: {
      ...(body.status ? { status: body.status } : {}),
      ...(body.scheduledAt ? { scheduledAt: new Date(body.scheduledAt) } : {}),
      ...(typeof body.meetLink === "string" ? { meetLink: body.meetLink } : {}),
      ...(typeof body.followUpRequired === "boolean" ? { followUpRequired: body.followUpRequired } : {}),
      ...(typeof body.followUpNotes === "string" ? { followUpNotes: body.followUpNotes } : {}),
    }});
    return NextResponse.json(consultation);
  } catch { return NextResponse.json({ error: "Could not update consultation." }, { status: 503 }); }
}
