import { NextRequest, NextResponse } from "next/server";
import { questionnaireSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendEnquiryEmails } from "@/lib/email";
import { appendQuestionnaireToGoogleSheet } from "@/lib/google-sheets";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!checkRateLimit(`questionnaire:${ip}`)) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429 },
    );
  }
  try {
    const json = await request.json();
    const parsed = questionnaireSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the highlighted fields.",
          fields: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const reference = crypto.randomUUID();
    const submittedAt = new Date();

    await appendQuestionnaireToGoogleSheet({ reference, submittedAt, data });

    await sendEnquiryEmails({
      fullName: data.fullName,
      email: data.email,
      category: data.category,
      id: reference,
    }).catch(() => undefined);
    return NextResponse.json(
      { id: reference, message: "Your enquiry has been submitted." },
      { status: 201 },
    );
  } catch {
    console.error("Questionnaire submission failed");
    return NextResponse.json(
      { error: "The submission could not be saved. Please try again later." },
      { status: 503 },
    );
  }
}
