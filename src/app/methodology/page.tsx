import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Methodology", description: "A flexible, multidisciplinary approach to structured problem-solving." };

export default function MethodologyPage() {
  const methods = [["01","Clarify","Define the problem, desired outcome, stakeholders and constraints."],["02","Understand","Use evidence, critical thinking and systems awareness to examine context."],["03","Diagnose","Test assumptions and identify root causes without premature conclusions."],["04","Generate","Develop and compare viable solutions using creative and logical reasoning."],["05","Decide","Apply decision criteria and assess trade-offs, risks and reversibility."],["06","Implement","Convert the selected direction into priorities, milestones and next steps."]];
  return <>
    <PageHero eyebrow="Methodology" title="Rigorous thinking, adapted to the problem." intro="The method is flexible: tools are selected according to the nature of the problem rather than forcing every situation into a fixed framework." />
    <section className="section"><div className="container"><div className="grid gap-px bg-charcoal/10 md:grid-cols-2 lg:grid-cols-3">{methods.map(([n,title,text])=><article key={n} className="bg-warm-white p-8"><span className="text-xs font-bold text-burgundy">{n}</span><h2 className="mt-5 font-serif text-2xl">{title}</h2><p className="mt-4 leading-7 text-muted-grey">{text}</p></article>)}</div><div className="mt-12 max-w-3xl"><p className="eyebrow">Disciplines in practice</p><p className="mt-5 text-lg leading-8 text-muted-grey">Depending on context, the process may incorporate critical thinking, logical reasoning, psychology and behavioural science, systems thinking, decision-making frameworks, research and evidence evaluation, root-cause analysis and creative problem-solving.</p></div></div></section>
  </>;
}
