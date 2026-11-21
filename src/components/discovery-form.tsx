"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

type FormData = Record<string, string | boolean>;
const initial: FormData = { fullName:"", email:"", phone:"", category:"", problemDescription:"", duration:"", previousAttempts:"", obstacles:"", desiredOutcome:"", supportFormat:"", urgency:"", additionalContext:"", privacyConsent:false };
const categories = ["Personal challenges","Academic challenges","Career decisions","Productivity","Difficult decisions","Interpersonal challenges","Practical challenges","Other"];

export function DiscoveryForm() {
  const [step,setStep] = useState(0);
  const [data,setData] = useState<FormData>(initial);
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
  const [success,setSuccess] = useState("");

  const set = (name:string,value:string|boolean) => setData(v=>({...v,[name]:value}));
  const validateStep = () => {
    if (step===0 && (!String(data.fullName).trim() || !/^\\S+@\\S+\\.\\S+$/.test(String(data.email)))) return "Please enter your name and a valid email address.";
    if (step===1 && (!data.category || String(data.problemDescription).trim().length < 20)) return "Choose a category and describe the problem in at least 20 characters.";
    if (step===2 && (!String(data.duration).trim() || !String(data.obstacles).trim() || !String(data.desiredOutcome).trim())) return "Please complete duration, obstacles and desired outcome.";
    if (step===3 && (!data.supportFormat || !data.urgency)) return "Please choose a support format and urgency.";
    return "";
  };
  const next = () => { const message=validateStep(); if(message){setError(message);return;} setError(""); setStep(s=>Math.min(s+1,3)); };
  const submit = async () => {
    const message=validateStep(); if(message){setError(message);return;} if(!data.privacyConsent){setError("Privacy consent is required.");return;}
    setLoading(true); setError("");
    try {
      const response=await fetch("/api/questionnaire",{method:"POST",headers:{ "Content-Type":"application/json" },body:JSON.stringify(data)});
      const result=await response.json();
      if(!response.ok) throw new Error(result.error || "Submission failed.");
      setSuccess(result.message);
    } catch(e) { setError(e instanceof Error ? e.message : "Submission failed."); }
    finally { setLoading(false); }
  };

  if(success) return <div className="card p-10 text-center"><div className="mx-auto flex size-14 items-center justify-center rounded-full bg-burgundy text-white"><Check /></div><h2 className="subheading mt-6">Enquiry received</h2><p className="mt-4 text-muted-grey">{success} Keep this reference for your records.</p><button onClick={()=>{setData(initial);setSuccess("");setStep(0)}} className="button button-outline mt-7">Submit another enquiry</button></div>;

  return <div className="card">
    <div className="border-b border-charcoal/10 p-6"><div className="flex items-center justify-between text-xs font-bold"><span>Step {step+1} of 4</span><span>{(step+1)*25}% complete</span></div><div className="mt-3 h-1.5 bg-cream"><div className="h-full bg-burgundy transition-all" style={{width:`${(step+1)*25}%`}} /></div></div>
    <div className="p-6 md:p-10">
      {step===0 && <div className="grid gap-5"><h2 className="subheading">About you</h2><label className="text-sm font-bold">Full name *<input className="field mt-2" value={String(data.fullName)} onChange={e=>set("fullName",e.target.value)} autoComplete="name"/></label><label className="text-sm font-bold">Email address *<input className="field mt-2" type="email" value={String(data.email)} onChange={e=>set("email",e.target.value)} autoComplete="email"/></label><label className="text-sm font-bold">Phone number <span className="font-normal text-muted-grey">(optional)</span><input className="field mt-2" value={String(data.phone)} onChange={e=>set("phone",e.target.value)} autoComplete="tel"/></label></div>}
      {step===1 && <div className="grid gap-5"><h2 className="subheading">The problem</h2><label className="text-sm font-bold">Problem category *<select className="field mt-2" value={String(data.category)} onChange={e=>set("category",e.target.value)}><option value="">Select a category</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label className="text-sm font-bold">Describe the problem *<textarea className="field mt-2 min-h-36" value={String(data.problemDescription)} onChange={e=>set("problemDescription",e.target.value)} placeholder="What is happening, and why does it feel difficult?"/></label></div>}
      {step===2 && <div className="grid gap-5"><h2 className="subheading">Context and direction</h2><label className="text-sm font-bold">How long has this existed? *<input className="field mt-2" value={String(data.duration)} onChange={e=>set("duration",e.target.value)} placeholder="For example: 3 months"/></label><label className="text-sm font-bold">Previous attempts to solve it<textarea className="field mt-2 min-h-24" value={String(data.previousAttempts)} onChange={e=>set("previousAttempts",e.target.value)} /></label><label className="text-sm font-bold">Main obstacles *<textarea className="field mt-2 min-h-24" value={String(data.obstacles)} onChange={e=>set("obstacles",e.target.value)} /></label><label className="text-sm font-bold">Desired outcome *<textarea className="field mt-2 min-h-24" value={String(data.desiredOutcome)} onChange={e=>set("desiredOutcome",e.target.value)} /></label></div>}
      {step===3 && <div className="grid gap-5"><h2 className="subheading">Support and consent</h2><label className="text-sm font-bold">Preferred support format *<select className="field mt-2" value={String(data.supportFormat)} onChange={e=>set("supportFormat",e.target.value)}><option value="">Select a format</option><option>One-time consultation</option><option>Multi-session engagement</option><option>Long-term implementation support</option></select></label><label className="text-sm font-bold">Urgency *<select className="field mt-2" value={String(data.urgency)} onChange={e=>set("urgency",e.target.value)}><option value="">Select urgency</option><option>Exploring options</option><option>Within 1 month</option><option>Within 2 weeks</option><option>Urgent</option></select></label><label className="text-sm font-bold">Additional context<textarea className="field mt-2 min-h-28" value={String(data.additionalContext)} onChange={e=>set("additionalContext",e.target.value)} /></label><label className="flex gap-3 text-sm leading-6"><input type="checkbox" checked={Boolean(data.privacyConsent)} onChange={e=>set("privacyConsent",e.target.checked)} /><span>I consent to this information being collected and used to review and respond to my enquiry. <a href="/privacy" className="underline">Privacy Policy</a></span></label></div>}
      {error && <p role="alert" className="mt-6 border-l-2 border-burgundy bg-cream px-4 py-3 text-sm text-burgundy">{error}</p>}
      <div className="mt-8 flex justify-between">{step>0?<button type="button" onClick={()=>{setError("");setStep(s=>s-1)}} className="button button-outline inline-flex"><ArrowLeft className="mr-2 size-4"/>Previous</button>:<span />} {step<3?<button type="button" onClick={next} className="button button-primary inline-flex">Next<ArrowRight className="ml-2 size-4"/></button>:<button type="button" disabled={loading} onClick={submit} className="button button-primary inline-flex">{loading?"Submitting...":"Submit Enquiry"}</button>}</div>
    </div>
  </div>;
}
