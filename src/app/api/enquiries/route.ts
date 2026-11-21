import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendEnquiryEmails } from "@/lib/email";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!checkRateLimit(`enquiry:${ip}`)) return NextResponse.json({ error: "Too many submissions." }, { status: 429 });
  try {
    const parsed = enquirySchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Invalid enquiry details.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
    const data = parsed.data;
    const client = await prisma.client.upsert({
      where: { email: data.email },
      update: { fullName: data.fullName, phone: data.phone || null },
      create: { fullName: data.fullName, email: data.email, phone: data.phone || null },
    });
    const enquiry = await prisma.enquiry.create({
      data: { clientId: client.id, source: "contact", questionnaire: { create: { category: data.category, consentAt: new Date(), responses: data as object } } },
    });
    await sendEnquiryEmails({ fullName: data.fullName, email: data.email, category: data.category, id: enquiry.id }).catch(() => undefined);
    return NextResponse.json({ id: enquiry.id, message: "Your enquiry has been submitted." }, { status: 201 });
  } catch {
    console.error("Contact submission failed");
    return NextResponse.json({ error: "The submission could not be saved." }, { status: 503 });
  }
}
