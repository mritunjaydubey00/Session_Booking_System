import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  category: z.string().min(2).max(80),
  problemDescription: z.string().trim().min(20).max(4000),
  privacyConsent: z.literal(true),
});

export const questionnaireSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  category: z.enum([
    "Personal challenges",
    "Academic challenges",
    "Career decisions",
    "Productivity",
    "Difficult decisions",
    "Interpersonal challenges",
    "Practical challenges",
    "Other",
  ]),
  problemDescription: z.string().trim().min(20).max(4000),
  duration: z.string().trim().min(2).max(200),
  previousAttempts: z.string().trim().max(3000).optional(),
  obstacles: z.string().trim().min(2).max(3000),
  desiredOutcome: z.string().trim().min(2).max(3000),
  supportFormat: z.enum(["One-time consultation", "Multi-session engagement", "Long-term implementation support"]),
  urgency: z.enum(["Exploring options", "Within 1 month", "Within 2 weeks", "Urgent"]),
  additionalContext: z.string().trim().max(4000).optional(),
  privacyConsent: z.literal(true),
});

export type QuestionnaireInput = z.infer<typeof questionnaireSchema>;
