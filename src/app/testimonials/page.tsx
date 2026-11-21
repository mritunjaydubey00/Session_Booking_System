import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Testimonials", description: "Client feedback placeholder pending verified testimonials." };

export default function TestimonialsPage() {
  return <><PageHero eyebrow="Testimonials" title="Client feedback" intro="Only verified, genuine feedback will be published on this page." /><section className="section"><div className="container"><div className="border border-dashed border-charcoal/20 bg-cream p-10 text-center"><p className="font-serif text-2xl">No testimonials are published yet.</p><p className="mt-3 text-muted-grey">This placeholder will be replaced only with permissioned feedback from real clients.</p></div></div></section></>;
}
