export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="border-b border-charcoal/10 bg-cream">
      <div className="container py-20 md:py-28">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="heading mt-5 max-w-4xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-grey">{intro}</p>
      </div>
    </section>
  );
}
