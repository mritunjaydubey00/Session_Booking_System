import Link from "next/link";

export function AdminShell({ title, children }: { title:string; children:React.ReactNode }) {
  return <div className="min-h-[700px] grid lg:grid-cols-[220px_1fr] bg-warm-white"><aside className="border-r border-charcoal/10 bg-deep-burgundy p-6 text-cream"><p className="font-serif text-xl">Admin</p><nav className="mt-8 grid gap-2 text-sm"><Link className="rounded px-3 py-2 hover:bg-cream/10" href="/admin">Overview</Link><Link className="rounded px-3 py-2 hover:bg-cream/10" href="/admin/enquiries">Enquiries</Link><Link className="rounded px-3 py-2 hover:bg-cream/10" href="/admin/consultations">Consultations</Link></nav></aside><main className="p-6 md:p-10"><h1 className="heading text-4xl">{title}</h1><div className="mt-8">{children}</div></main></div>;
}
