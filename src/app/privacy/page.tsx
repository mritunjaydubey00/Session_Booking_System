import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return <><PageHero eyebrow="Legal" title="Privacy Policy" intro="How enquiry and questionnaire information is collected and handled." /><article className="section"><div className="container max-w-3xl space-y-6 leading-8 text-muted-grey"><h2 className="subheading text-charcoal">Information collected</h2><p>When you submit an enquiry or questionnaire, we collect the contact details and problem information you provide, together with consent and submission timestamps.</p><h2 className="subheading text-charcoal">Use of information</h2><p>Information is used to review enquiries, communicate with prospective or existing clients, arrange consultations and maintain service records.</p><h2 className="subheading text-charcoal">Processing and retention</h2><p>Database and email records are restricted to authorised administrative access. Retention periods and deletion requests should be agreed directly with the provider.</p><h2 className="subheading text-charcoal">Third-party services</h2><p>The site may use PostgreSQL hosting, transactional email and analytics services. Only the minimum necessary information is shared with those providers.</p><h2 className="subheading text-charcoal">Your choices</h2><p>You may request access, correction or deletion of your information, subject to legal and professional record requirements, by using the contact page.</p></div></article></>;
}
