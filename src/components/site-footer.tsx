import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-charcoal/10 bg-deep-burgundy text-cream">
      <div className="container grid gap-10 py-14 md:grid-cols-3">
        <div><p className="font-serif text-2xl">Professional Problem-Solving</p><p className="mt-4 max-w-sm text-sm leading-7 text-cream/75">Turning confusion into actionable plans through a structured, confidential coaching process.</p></div>
        <div><p className="footer-heading">Explore</p><div className="mt-4 grid grid-cols-2 gap-3 text-sm"><Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/methodology">Methodology</Link><Link href="/testimonials">Testimonials</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
        <div><p className="footer-heading">Begin a conversation</p><Link href="/start" className="button button-light mt-5">Complete the discovery questionnaire</Link><p className="mt-5 text-xs leading-5 text-cream/65">Non-clinical coaching only. It does not provide psychotherapy, diagnosis, or replace medical or mental health treatment.</p></div>
      </div>
      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/60 flex items-center justify-center gap-4">
        <span>© 2026 Professional Problem-Solving</span>
        <span className="text-cream/30">·</span>
        <Link href="/admin" className="text-cream/40 hover:text-cream transition-colors" title="System Access">Access</Link>
      </div>
    </footer>
  );
}
