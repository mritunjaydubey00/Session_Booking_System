import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Terms and Conditions" };

export default function TermsPage() {
  return <><PageHero eyebrow="Legal" title="Terms and Conditions" intro="The scope and limitations of the Professional Problem-Solving service." /><article className="section"><div className="container max-w-3xl space-y-6 leading-8 text-muted-grey"><h2 className="subheading text-charcoal">Nature of service</h2><p>Professional Problem-Solving provides structured, non-clinical coaching and consultation. It is not psychotherapy, psychological diagnosis or medical treatment and should not replace support from a qualified healthcare professional.</p><h2 className="subheading text-charcoal">No guaranteed outcome</h2><p>The service supports analysis and planning, but does not guarantee decisions, results or resolution of any problem.</p><h2 className="subheading text-charcoal">Client responsibility</h2><p>Clients remain responsible for decisions and actions taken before, during and after an engagement.</p><h2 className="subheading text-charcoal">Professional boundaries</h2><p>Requests outside the provider&apos;s competence may be declined or referred. In emergencies or situations involving imminent harm, contact an appropriate local emergency or crisis service.</p></div></article></>;
}
