import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json();
    if (!body.consultationId || typeof body.title !== "string" || !body.title.trim()) return NextResponse.json({ error: "Consultation and report title are required." }, { status: 400 });
    const report = await prisma.sessionReport.create({ data: { consultationId: body.consultationId, title: body.title.trim(), fileName: body.fileName || null, storageKey: body.storageKey || null, mimeType: body.mimeType || null, sizeBytes: body.sizeBytes ? Number(body.sizeBytes) : null } });
    return NextResponse.json(report, { status: 201 });
  } catch { return NextResponse.json({ error: "Could not create report metadata." }, { status: 503 }); }
}
