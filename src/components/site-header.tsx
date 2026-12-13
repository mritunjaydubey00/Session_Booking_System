import Link from "next/link";

const links = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Methodology", "/methodology"],
  ["Testimonials", "/testimonials"],
  ["FAQs", "/faqs"],
  ["Contact", "/contact"],
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-warm-white/95 backdrop-blur">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="brand-mark" aria-label="Professional Problem-Solving home">
          <span>Professional</span><strong>Problem-Solving</strong>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="nav-link">
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/start" className="button button-primary hidden sm:inline-flex">
          Start Your Journey
        </Link>
      </div>
    </header>
  );
}
