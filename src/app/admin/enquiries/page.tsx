"use client";
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect,useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import Link from "next/link";

type Enquiry={id:string;status:string;createdAt:string;client:{fullName:string;email:string}};

export default function EnquiriesPage() {
 const [items,setItems]=useState<Enquiry[]>([]); const [search,setSearch]=useState(""); const [status,setStatus]=useState(""); const [loading,setLoading]=useState(true); const [error,setError]=useState("");
 async function load(){setLoading(true);setError("");try{const params=new URLSearchParams();if(search)params.set("search",search);if(status)params.set("status",status);const res=await fetch("/api/admin/enquiries?"+params);if(res.status===401){location.href="/admin/login";return;}const data=await res.json();if(!res.ok)throw new Error(data.error||"Unable to load.");setItems(data);}catch(e){setError(e instanceof Error?e.message:"Unable to load.");}finally{setLoading(false);} }
 useEffect(()=>{load()},[]);
 return <AdminShell title="Enquiries"><div className="mb-5 flex flex-wrap gap-3"><input className="field max-w-xs" placeholder="Search name or email" value={search} onChange={e=>setSearch(e.target.value)} /><select className="field max-w-xs" value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option>{["NEW","UNDER_REVIEW","APPROVED","REJECTED","CONSULTATION_BOOKED","COMPLETED"].map(s=><option key={s}>{s}</option>)}</select><button onClick={load} className="button button-primary">Search</button></div>{loading?<div className="card h-40 animate-pulse bg-cream"/>:error?<p className="text-burgundy">{error}</p>:items.length===0?<div className="card p-10 text-center text-muted-grey">No enquiries match this view.</div>:<div className="card overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b border-charcoal/10 bg-cream"><tr><th className="p-4">Client</th><th className="p-4">Status</th><th className="p-4">Submitted</th><th className="p-4"></th></tr></thead><tbody>{items.map(item=><tr key={item.id} className="border-b border-charcoal/10"><td className="p-4"><strong>{item.client.fullName}</strong><br/><span className="text-muted-grey">{item.client.email}</span></td><td className="p-4">{item.status}</td><td className="p-4">{new Date(item.createdAt).toLocaleDateString()}</td><td className="p-4"><Link className="font-bold text-burgundy" href={`/admin/enquiries/${item.id}`}>Open</Link></td></tr>)}</tbody></table></div>}</AdminShell>;
}
