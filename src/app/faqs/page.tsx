import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "FAQs", description: "Questions about the process, format, privacy and professional boundaries." };

export default function FAQsPage() {
  const faqs = [
    ["What kinds of problems can we address?","Personal challenges, academic decisions, career choices, productivity, difficult decisions, interpersonal situations and practical problems may be suitable. The coach may decline or refer matters outside their competence."],
    ["How does a consultation work?","Consultations are held online through Google Meet. The process begins with discovery, moves into structured exploration and ends with a personalised plan."],
    ["How should I prepare?","Complete the discovery questionnaire honestly and gather any relevant notes, deadlines or documents that can support the conversation. Preparation should not involve preparing a perfect account."],
    ["What will I receive?","The engagement includes a structured discussion and a comprehensive post-session report summarising findings and proposed action steps."],
    ["How is pricing handled?","Pricing depends on the engagement format and scope. Confirmed pricing will be discussed directly before booking; no prices are invented or implied here."],
    ["Are conversations confidential?","Information is handled with appropriate care and access controls. It may be retained for enquiry and service management; details are described in the privacy policy."],
    ["Can I arrange follow-up support?","Optional follow-up sessions and longer implementation support can be considered according to need and availability."],
    ["Is this psychotherapy or medical care?","No. This is non-clinical problem-solving coaching. It does not provide diagnosis, psychotherapy or emergency support, and does not replace medical or mental health treatment."],
  ];
  return <><PageHero eyebrow="FAQs" title="Clear answers before we begin." intro="A few practical details about the service and the boundaries of the work." /><section className="section"><div className="container max-w-4xl">{faqs.map(([q,a])=><details key={q} className="border-b border-charcoal/15 py-6"><summary className="cursor-pointer list-none font-serif text-xl">{q}</summary><p className="mt-4 leading-7 text-muted-grey">{a}</p></details>)}</div></section></>;
}
