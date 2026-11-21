import { Resend } from "resend";

export async function sendEnquiryEmails(input: {
  fullName: string;
  email: string;
  category: string;
  id: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { sent: false, reason: "RESEND_API_KEY is not configured" };

  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM_EMAIL ?? "Professional Problem-Solving <onboarding@resend.dev>";
  const coachEmail = process.env.COACH_TO_EMAIL ?? process.env.ADMIN_EMAIL;

  if (coachEmail) {
    await resend.emails.send({
      from,
      to: coachEmail,
      subject: `New discovery enquiry: ${input.fullName}`,
      text: `A new ${input.category} enquiry was submitted.\n\nClient: ${input.fullName}\nEmail: ${input.email}\nEnquiry ID: ${input.id}`,
    });
  }

  await resend.emails.send({
    from,
    to: input.email,
    subject: "We received your discovery enquiry",
    text: `Hello ${input.fullName},\n\nThank you for sharing your enquiry. It has been received and will be reviewed confidentially.\n\nReference: ${input.id}\n\nProfessional Problem-Solving`,
  });

  return { sent: true };
}
