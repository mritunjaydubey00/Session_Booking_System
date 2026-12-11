import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { readAllSheetRows } from "@/lib/google-sheets";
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
    const rows = await readAllSheetRows();
    counts.total = rows.length;
    for (const r of rows) {
      if (r.status === "NEW") counts.new++;
      else if (r.status === "UNDER_REVIEW") counts.review++;
      else if (r.status === "APPROVED") counts.approved++;
      else if (r.status === "CONSULTATION_BOOKED") counts.booked++;
      else if (r.status === "COMPLETED") counts.completed++;
    }
  } catch {}
  return <AdminShell title="Dashboard"><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{[
    ["Total enquiries",counts.total],["New enquiries",counts.new],["Under review",counts.review],["Approved",counts.approved],["Consultations booked",counts.booked],["Completed",counts.completed],
  ].map(([label,value])=><div key={String(label)} className="card p-6"><p className="text-sm text-muted-grey">{label}</p><p className="mt-3 font-serif text-4xl">{value}</p></div>)}</div>{counts.total===0&&<div className="mt-8 border border-dashed border-charcoal/20 p-10 text-center text-muted-grey">No enquiry records yet. Submissions appear here once Google Sheets is configured.</div>}</AdminShell>;
}
