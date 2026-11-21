import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Services", description: "One-time, multi-session and long-term problem-solving engagements." };

export default function ServicesPage() {
  const steps = ["Initial discovery","Online consultation through Google Meet","Problem exploration","Root-cause analysis","Identification of possible solutions","Personalised action plan","Comprehensive post-session report","Optional follow-up sessions"];
  return <>
    <PageHero eyebrow="Services" title="A consultation designed to produce clarity and direction." intro="The flagship engagement moves beyond surface discussion to understand the problem, evaluate options and create an actionable plan." />
    <section className="section"><div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">Flagship offering</p><h2 className="subheading mt-5">Problem Clarity &amp; Strategy Session</h2><p className="mt-5 leading-8 text-muted-grey">Engagement details and pricing are configured according to the scope of the problem. No pricing is presented until it is confirmed by the coach.</p><Link href="/start" className="button button-primary mt-7 inline-flex">Start Your Discovery</Link></div><ol className="grid gap-3">{steps.map((step,i)=><li key={step} className="card grid grid-cols-[56px_1fr] items-center p-5"><span className="font-serif text-2xl text-burgundy">{String(i+1).padStart(2,"0")}</span><span className="font-medium">{step}</span></li>)}</ol></div></section>
    <section className="section bg-cream"><div className="container"><p className="eyebrow">Engagement formats</p><div className="mt-8 grid gap-5 md:grid-cols-3">{["One-time consultation","Multi-session engagement","Long-term implementation support"].map((title,i)=><article key={title} className="border-t-2 border-burgundy bg-warm-white p-8"><p className="text-xs font-bold text-burgundy">FORMAT 0{i+1}</p><h3 className="mt-4 font-serif text-2xl">{title}</h3><p className="mt-4 leading-7 text-muted-grey">{i===0?"Focused clarity and a clear plan for a defined problem.":i===1?"Structured sessions for more complex or evolving challenges.":"Ongoing accountability and adaptation during implementation."}</p></article>)}</div></div></section>
  </>;
}
