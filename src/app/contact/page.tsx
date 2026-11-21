import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "Contact", description: "Contact the Professional Problem-Solving service." };

export default function ContactPage() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  return (
    <>
      <PageHero eyebrow="Contact" title="Begin a professional conversation." intro="Share a brief enquiry or continue directly to the structured discovery questionnaire." />
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <aside>
            <p className="eyebrow">Direct contact</p>
            <div className="mt-6 space-y-5">
              <p><strong>Email</strong><br /><span className="text-muted-grey">{process.env.COACH_TO_EMAIL || "Configure COACH_TO_EMAIL"}</span></p>
              {whatsapp && <p><strong>WhatsApp</strong><br /><a className="text-burgundy underline" href={`https://wa.me/${whatsapp.replace(/\D/g,"")}`} target="_blank" rel="noreferrer">Open chat</a></p>}
              <p className="pt-5 border-t border-charcoal/10 text-sm leading-6 text-muted-grey">For urgent harm or crisis concerns, contact an appropriate local emergency or crisis service. This service is not emergency support.</p>
            </div>
          </aside>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
