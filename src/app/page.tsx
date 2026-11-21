import Link from "next/link";
import { ArrowRight, Compass, Layers3, Route } from "lucide-react";

export default function Home() {
  return (
    <>
      <section className="bg-warm-white">
        <div className="container grid min-h-[650px] items-center gap-12 py-20 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <p className="eyebrow">Structured thinking. Clear direction.</p>
            <h1 className="display mt-6">From Confusion to Clarity.<br /><span className="text-burgundy">From Clarity to Action.</span></h1>
            <p className="mt-8 max-w-xl text-xl leading-8 text-muted-grey">A confidential, multidisciplinary coaching service for complex personal, academic, career and practical problems.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/start" className="button button-primary inline-flex">Start Your Journey <ArrowRight className="ml-2 size-4" /></Link>
              <Link href="/methodology" className="button button-outline inline-flex">Explore My Approach</Link>
            </div>
          </div>
          <div className="border border-charcoal/10 bg-cream p-8 md:p-12">
            <p className="eyebrow">The core proposition</p>
            <p className="mt-5 font-serif text-4xl leading-tight">Turning confusion into actionable plans.</p>
            <div className="mt-10 grid gap-6">
              {[["01", "Understand", "Clarify the real problem and the context around it."], ["02", "Analyse", "Examine causes, constraints, assumptions and options."], ["03", "Act", "Leave with priorities, next steps and a practical plan."]].map(([n,t,d]) =>
                <div key={n} className="grid grid-cols-[44px_1fr] border-t border-charcoal/10 pt-5"><span className="text-xs font-bold text-burgundy">{n}</span><div><h3 className="font-serif text-xl">{t}</h3><p className="mt-1 text-sm leading-6 text-muted-grey">{d}</p></div></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <p className="eyebrow">A deliberate process</p>
          <h2 className="heading mt-5 max-w-3xl">Complex problems need structure, not generic advice.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[{icon: Compass, title:"Problem clarity", text:"We define what is truly happening, what matters and what success should look like."},{icon: Layers3,title:"Root-cause analysis",text:"We examine underlying causes, behavioural patterns and the wider system."},{icon: Route,title:"An actionable plan",text:"You receive realistic priorities and concrete next steps tailored to your situation."}].map(({icon:Icon,title,text}) =>
              <article key={title} className="card p-8"><Icon className="size-7 text-burgundy"/><h3 className="mt-8 font-serif text-2xl">{title}</h3><p className="mt-4 leading-7 text-muted-grey">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section bg-warm-white">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="border-l-4 border-burgundy pl-8"><p className="eyebrow">Flagship engagement</p><h2 className="heading mt-5">Problem Clarity &amp; Strategy Session</h2></div>
          <div><p className="text-lg leading-8 text-muted-grey">A structured online consultation that moves from initial discovery through problem exploration, root-cause analysis and a personalised action plan. A comprehensive post-session report helps you continue with confidence.</p><Link href="/services" className="mt-7 inline-flex items-center font-bold text-burgundy">View the complete process <ArrowRight className="ml-2 size-4"/></Link></div>
        </div>
      </section>

      <section className="section bg-burgundy text-white">
        <div className="container text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-cream/70">Ready when you are</p><h2 className="heading mx-auto mt-5 max-w-3xl">Start by sharing what feels unclear.</h2><p className="mx-auto mt-5 max-w-2xl leading-7 text-cream/80">The discovery questionnaire helps establish context before a consultation and is handled confidentially.</p><Link href="/start" className="button button-light mt-8 inline-flex">Complete the Discovery Questionnaire</Link></div>
      </section>
    </>
  );
}
