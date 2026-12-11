import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "About", description: "Professional introduction and problem-solving philosophy." };

export default function AboutPage() {
  return <>
    <PageHero eyebrow="About" title="A disciplined approach to questions that feel unsettled." intro="Professional Problem-Solving provides structured, non-clinical support for people facing complex, high-context decisions and practical challenges." />
    <section className="section">
      <div className="container grid gap-12 md:grid-cols-[.7fr_1.3fr]">
        <div className="relative aspect-[4/5] bg-cream border border-charcoal/10 overflow-hidden"><Image src="/professional-photograph.jpg" alt="Professional photograph" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" priority /></div>
        <div><p className="eyebrow">Professional introduction</p><h2 className="subheading mt-5">Clear thinking begins with a careful understanding of the problem.</h2><div className="mt-7 space-y-5 leading-8 text-muted-grey"><p>I work with clients who have reached a point where instinct, isolated advice or more information is no longer enough. The work focuses on making the situation legible, separating urgent concerns from underlying causes, and identifying a realistic path forward.</p><p>The coaching relationship is collaborative and practical. It does not assume that every difficulty has a single correct answer. Instead, it creates the conditions to evaluate options, constraints and trade-offs carefully.</p></div></div>
      </div>
    </section>
    <section className="section bg-cream"><div className="container grid gap-10 md:grid-cols-2"><div><p className="eyebrow">Philosophy</p><h2 className="subheading mt-5">Good decisions are built, not guessed.</h2><p className="mt-5 leading-8 text-muted-grey">Problem-solving is a disciplined process: understand the system, challenge assumptions, examine evidence, choose appropriate criteria and convert conclusions into workable action.</p></div><div><p className="eyebrow">Experience & credentials</p><h2 className="subheading mt-5">Context should guide the process.</h2><p className="mt-5 leading-8 text-muted-grey">Professional background, credentials and relevant experience can be added here when verified. This section intentionally contains no invented qualifications or employment claims.</p></div></div></section>
  </>;
}
