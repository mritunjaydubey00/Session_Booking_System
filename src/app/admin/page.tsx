import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/admin-shell";
import { connection } from "next/server";
import { Suspense } from "react";


export default function AdminDashboard() {
  return <Suspense fallback={<div className="p-10">Loading dashboard...</div>}><AdminDashboardContent /></Suspense>;
}

async function AdminDashboardContent() {
  await connection();
  const session = await getSession();
  if (!session) redirect("/admin/login");
  let counts = { total:0,new:0,review:0,approved:0,booked:0,completed:0 };
  try {
    const [total,newCount,review,approved,booked,completed]=await Promise.all([
      prisma.enquiry.count(),
      prisma.enquiry.count({where:{status:"NEW"}}),
      prisma.enquiry.count({where:{status:"UNDER_REVIEW"}}),
      prisma.enquiry.count({where:{status:"APPROVED"}}),
      prisma.enquiry.count({where:{status:"CONSULTATION_BOOKED"}}),
      prisma.enquiry.count({where:{status:"COMPLETED"}}),
    ]);
    counts={total,new:newCount,review,approved,booked,completed};
  } catch {}
  return <AdminShell title="Dashboard"><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{[
    ["Total enquiries",counts.total],["New enquiries",counts.new],["Under review",counts.review],["Approved",counts.approved],["Consultations booked",counts.booked],["Completed",counts.completed],
  ].map(([label,value])=><div key={String(label)} className="card p-6"><p className="text-sm text-muted-grey">{label}</p><p className="mt-3 font-serif text-4xl">{value}</p></div>)}</div>{counts.total===0&&<div className="mt-8 border border-dashed border-charcoal/20 p-10 text-center text-muted-grey">No enquiry records yet. Database connectivity and configuration determine whether records appear here.</div>}</AdminShell>;
}
