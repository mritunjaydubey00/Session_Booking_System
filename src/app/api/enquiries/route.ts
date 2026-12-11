import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendEnquiryEmails } from "@/lib/email";
import { appendContactToGoogleSheet } from "@/lib/google-sheets";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!checkRateLimit(`enquiry:${ip}`)) return NextResponse.json({ error: "Too many submissions." }, { status: 429 });
  try {
    const parsed = enquirySchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Invalid enquiry details.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
    const data = parsed.data;
    const reference = crypto.randomUUID();
    const submittedAt = new Date();
    await appendContactToGoogleSheet({ reference, submittedAt, data });
    await sendEnquiryEmails({ fullName: data.fullName, email: data.email, category: data.category, id: reference }).catch(() => undefined);
    return NextResponse.json({ id: reference, message: "Your enquiry has been submitted." }, { status: 201 });
  } catch {
    console.error("Contact submission failed");
    return NextResponse.json({ error: "The submission could not be saved." }, { status: 503 });
  }
}
