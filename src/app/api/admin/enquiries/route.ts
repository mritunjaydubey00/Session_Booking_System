import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { readAllSheetRows } from "@/lib/google-sheets";

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.trim().toLowerCase() ?? "";
  const status = searchParams.get("status")?.trim().toUpperCase() ?? "";
  try {
    const rows = await readAllSheetRows();
    const filtered = rows.filter((r) => {
      if (status && r.status !== status) return false;
      if (search && !r.fullName.toLowerCase().includes(search) && !r.email.toLowerCase().includes(search)) return false;
      return true;
    });
    const items = filtered.map((r) => ({
      id: r.reference,
      status: r.status,
      createdAt: r.submittedAt,
      client: { fullName: r.fullName, email: r.email },
    }));
    return NextResponse.json(items);
  } catch {
    console.error("Enquiry records unavailable");
    return NextResponse.json({ error: "Enquiry records unavailable." }, { status: 503 });
  }
}
