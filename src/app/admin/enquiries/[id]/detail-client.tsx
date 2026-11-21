"use client";
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect,useState } from "react";
import { useParams,useRouter } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";

export default function EnquiryDetail() {
 type Note = { id:string; content:string; createdAt:string };
 type EnquiryDetail = { id:string; status:string; createdAt:string; client:{fullName:string;email:string;phone?:string|null}; questionnaire?:{category:string;responses:Record<string,string|boolean|null>} ; notes:Note[] };
 const params=useParams(); const router=useRouter(); const [item,setItem]=useState<EnquiryDetail|null>(null); const [status,setStatus]=useState(""); const [note,setNote]=useState(""); const [error,setError]=useState("");
 async function load(){const res=await fetch(`/api/admin/enquiries/${params.id}`);if(res.status===401){location.href="/admin/login";return;}const data=await res.json();if(!res.ok){setError(data.error||"Unable to load.");return;}setItem(data);setStatus(data.status);}
 useEffect(()=>{load()},[params.id]);
 async function save(){const res=await fetch(`/api/admin/enquiries/${params.id}`,{method:"PATCH",headers:{ "Content-Type":"application/json" },body:JSON.stringify({status,note})});if(!res.ok){setError("Update failed.");return;}setNote("");load();}
 async function remove(){if(!confirm("Delete this enquiry and its questionnaire data?"))return;const res=await fetch(`/api/admin/enquiries/${params.id}`,{method:"DELETE"});if(res.ok)router.push("/admin/enquiries");else setError("Delete failed.");}
 if(!item)return <AdminShell title="Enquiry"><p>{error||"Loading..."}</p></AdminShell>;
 const responses=item.questionnaire?.responses||{};
 return <AdminShell title={`Enquiry: ${item.client.fullName}`}><div className="grid gap-6 lg:grid-cols-[1fr_320px]"><div className="card p-6"><p className="eyebrow">Client details</p><dl className="mt-5 grid gap-4 sm:grid-cols-2">{[["Email",item.client.email],["Phone",item.client.phone||"Not provided"],["Category",item.questionnaire?.category||"Contact enquiry"],["Submitted",new Date(item.createdAt).toLocaleString()],...Object.entries(responses).filter(([k])=>!["fullName","email","phone","privacyConsent"].includes(k)).map(([k,v])=>[k.replace(/([A-Z])/g," $1"),String(v||"Not provided")])].map(([k,v])=><div key={k}><dt className="text-xs font-bold uppercase tracking-wide text-muted-grey">{k}</dt><dd className="mt-1 break-words">{v}</dd></div>)}</dl></div><aside className="grid content-start gap-5"><div className="card p-6"><label className="text-sm font-bold">Status<select className="field mt-2" value={status} onChange={e=>setStatus(e.target.value)}>{["NEW","UNDER_REVIEW","APPROVED","REJECTED","CONSULTATION_BOOKED","COMPLETED"].map(s=><option key={s}>{s}</option>)}</select></label><label className="mt-5 block text-sm font-bold">Internal note<textarea className="field mt-2 min-h-28" value={note} onChange={e=>setNote(e.target.value)} /></label><button onClick={save} className="button button-primary mt-4 w-full">Save Changes</button><button onClick={remove} className="mt-3 text-sm text-burgundy underline">Delete enquiry</button></div><div className="card p-6"><p className="eyebrow">Internal notes</p><div className="mt-4 grid gap-3">{item.notes?.length?item.notes.map((n:Note)=><div key={n.id} className="border-l-2 border-burgundy pl-3 text-sm"><p>{n.content}</p><p className="mt-1 text-xs text-muted-grey">{new Date(n.createdAt).toLocaleString()}</p></div>):<p className="text-sm text-muted-grey">No notes yet.</p>}</div></div></aside></div></AdminShell>;
}
