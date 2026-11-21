"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router=useRouter(); const [error,setError]=useState(""); const [loading,setLoading]=useState(false);
  async function submit(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setLoading(true); setError("");
    const form=new FormData(e.currentTarget);
    try { const res=await fetch("/api/admin/login",{method:"POST",headers:{ "Content-Type":"application/json" },body:JSON.stringify({email:form.get("email"),password:form.get("password")})}); const data=await res.json(); if(!res.ok)throw new Error(data.error||"Login failed."); router.replace("/admin"); router.refresh(); } catch(e){setError(e instanceof Error?e.message:"Login failed.");} finally{setLoading(false);}
  }
  return <section className="min-h-[650px] bg-cream py-20"><div className="container max-w-md"><form onSubmit={submit} className="card p-8"><p className="eyebrow">Private access</p><h1 className="subheading mt-4">Administrator login</h1><label className="mt-8 block text-sm font-bold">Email<input name="email" type="email" className="field mt-2" required /></label><label className="mt-5 block text-sm font-bold">Password<input name="password" type="password" className="field mt-2" required /></label>{error&&<p className="mt-5 text-sm text-burgundy">{error}</p>}<button disabled={loading} className="button button-primary mt-7 w-full">{loading?"Signing in...":"Sign in"}</button></form></div></section>;
}
