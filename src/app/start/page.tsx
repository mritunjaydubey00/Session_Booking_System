import type { Metadata } from "next";
import { DiscoveryForm } from "@/components/discovery-form";

export const metadata: Metadata = { title: "Start Here", description: "Complete a confidential discovery questionnaire." };

export default function StartPage() {
  return <><section className="border-b border-charcoal/10 bg-cream"><div className="container py-14 md:py-20"><p className="eyebrow">Start Here</p><h1 className="heading mt-5 max-w-3xl">Tell me what feels unclear.</h1><p className="mt-5 max-w-2xl leading-8 text-muted-grey">This questionnaire creates a structured starting point for a conversation. Your responses are confidential and are not sent to external AI services.</p></div></section><section className="section"><div className="container max-w-4xl"><DiscoveryForm /></div></section></>;
}
