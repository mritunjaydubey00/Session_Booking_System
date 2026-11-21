import { NextRequest, NextResponse } from "next/server";
import { questionnaireSchema } from "@/lib/validation";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendEnquiryEmails } from "@/lib/email";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!checkRateLimit(`questionnaire:${ip}`)) {
    return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });
  }
  try {
    const json = await request.json();
    const parsed = questionnaireSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
    }
    const data = parsed.data;
    const recent = await prisma.enquiry.findFirst({
      where: { client: { email: data.email }, createdAt: { gte: new Date(Date.now() - 10 * 60 * 1000) } },
      select: { id: true },
    });
    if (recent) return NextResponse.json({ error: "A recent enquiry already exists for this email.", id: recent.id }, { status: 409 });

    const client = await prisma.client.upsert({
      where: { email: data.email },
      update: { fullName: data.fullName, phone: data.phone || null },
      create: { fullName: data.fullName, email: data.email, phone: data.phone || null },
    });
    const enquiry = await prisma.enquiry.create({
      data: {
        clientId: client.id,
        status: "NEW",
        source: "discovery",
        questionnaire: {
          create: { category: data.category, consentAt: new Date(), responses: data as object },
        },
      },
    });
    await sendEnquiryEmails({ fullName: data.fullName, email: data.email, category: data.category, id: enquiry.id }).catch(() => undefined);
    return NextResponse.json({ id: enquiry.id, message: "Your enquiry has been submitted." }, { status: 201 });
  } catch {
    console.error("Questionnaire submission failed");
    return NextResponse.json({ error: "The submission could not be saved. Please try again later." }, { status: 503 });
  }
}
