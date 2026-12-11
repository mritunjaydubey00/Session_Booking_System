import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { findSheetRowByReference, updateSheetRow, deleteSheetRow } from "@/lib/google-sheets";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  try {
    const row = await findSheetRowByReference(id);
    if (!row) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({
      id: row.reference,
      status: row.status,
      createdAt: row.submittedAt,
      client: { fullName: row.fullName, email: row.email, phone: row.phone || null },
      questionnaire: {
        category: row.category || "Contact enquiry",
        responses: {
          fullName: row.fullName,
          email: row.email,
          phone: row.phone,
          category: row.category,
          problemDescription: row.problemDescription,
          duration: row.duration,
          previousAttempts: row.previousAttempts,
          obstacles: row.obstacles,
          desiredOutcome: row.desiredOutcome,
          supportFormat: row.supportFormat,
          urgency: row.urgency,
          additionalContext: row.additionalContext,
        },
      },
      notes: row.notes ? [{ id: "notes", content: row.notes, createdAt: row.submittedAt }] : [],
    });
  } catch {
    console.error("Enquiry record unavailable");
    return NextResponse.json({ error: "Enquiry record unavailable." }, { status: 503 });
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  try {
    const body = await request.json();
    const status = typeof body.status === "string" ? body.status : undefined;
    const note = typeof body.note === "string" ? body.note : undefined;
    if (status) await updateSheetRow(id, status, note);
    else if (note) await updateSheetRow(id, "NEW", note);
    return NextResponse.json({ ok: true });
  } catch {
    console.error("Update failed");
    return NextResponse.json({ error: "Update failed." }, { status: 503 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  try {
    await deleteSheetRow(id);
    return NextResponse.json({ ok: true });
  } catch {
    console.error("Delete failed");
    return NextResponse.json({ error: "Delete failed." }, { status: 503 });
  }
}
