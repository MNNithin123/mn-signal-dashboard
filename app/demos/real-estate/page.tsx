"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Building2, CheckCircle2, CircleDot, Clock3, Filter, Search, ShieldCheck, Users } from "lucide-react";

const sampleLeads = [
  { id:"LS-1048", name:"Aarav Mehta", area:"Kondapur", type:"2 BHK Apartment", budget:"₹75–85L", status:"New", source:"Website", age:"12 min ago" },
  { id:"LS-1047", name:"Diya Reddy", area:"Tellapur", type:"Villa", budget:"₹1.2–1.5Cr", status:"Contacted", source:"Referral", age:"1 hr ago" },
  { id:"LS-1046", name:"Kabir Sharma", area:"Kukatpally", type:"2 BHK Apartment", budget:"₹60–70L", status:"Qualified", source:"Website", age:"3 hrs ago" },
  { id:"LS-1045", name:"Ananya Rao", area:"Nallagandla", type:"3 BHK Apartment", budget:"₹90L–1Cr", status:"Follow-up", source:"Campaign", age:"Yesterday" },
  { id:"LS-1044", name:"Ishaan Varma", area:"Miyapur", type:"Plot", budget:"₹45–55L", status:"New", source:"Website", age:"Yesterday" },
];

type Status = "All" | "New" | "Contacted" | "Qualified" | "Follow-up";
const statusStyle: Record<string,string> = { New:"border-sky-300/20 bg-sky-300/10 text-sky-200", Contacted:"border-violet-300/20 bg-violet-300/10 text-violet-200", Qualified:"border-emerald-300/20 bg-emerald-300/10 text-emerald-200", "Follow-up":"border-amber-300/20 bg-amber-300/10 text-amber-200" };

export default function RealEstateDemoPage() {
  const [filter,setFilter] = useState<Status>("All");
  const [query,setQuery] = useState("");
  const visible = useMemo(()=>sampleLeads.filter((lead)=>(filter==="All" || lead.status===filter) && (lead.name+" "+lead.area+" "+lead.id).toLowerCase().includes(query.toLowerCase())),[filter,query]);
  return (
    <main className="min-h-screen bg-[#080b0a] text-white">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5"><Link href="/showcase" className="inline-flex items-center gap-2 text-xs text-white/55 hover:text-white"><ArrowLeft size={15}/> Showcase</Link><span className="rounded-full border border-amber-300/20 bg-amber-300/[.06] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.17em] text-amber-200">Interactive sample · fictional data</span></header>
        <div className="flex flex-col gap-3 py-9 sm:flex-row sm:items-end sm:justify-between"><div><div className="flex items-center gap-2 text-emerald-200"><Building2 size={17}/><span className="text-[10px] font-semibold uppercase tracking-[.2em]">LeadOS / Aarav Estates</span></div><h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Lead workspace</h1><p className="mt-2 text-sm text-white/45">A simple view of enquiries, customer context and next actions.</p></div><div className="flex items-center gap-2 text-[10px] text-white/35"><ShieldCheck size={14}/> Demo mode · no live customer data</div></div>
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[{label:"Sample leads",value:"05",icon:Users},{label:"New enquiries",value:"02",icon:CircleDot},{label:"Qualified",value:"01",icon:CheckCircle2},{label:"Need follow-up",value:"01",icon:Clock3}].map(({label,value,icon:Icon})=><article key={label} className="rounded-2xl border border-white/10 bg-white/[.035] p-4 sm:p-5"><div className="flex items-center justify-between text-white/40"><span className="text-[10px] uppercase tracking-[.14em]">{label}</span><Icon size={16}/></div><p className="mt-4 text-3xl font-semibold tabular-nums">{value}</p></article>)}
        </section>
        <section className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#101513]">
          <div className="flex flex-col gap-4 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"><div><h2 className="text-sm font-semibold">Recent enquiries</h2><p className="mt-1 text-[11px] text-white/40">Explore the sample pipeline using filters and search.</p></div><label className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-2"><Search size={14} className="text-white/35"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search leads…" className="w-full bg-transparent text-xs outline-none placeholder:text-white/30 sm:w-44"/></label></div>
          <div className="flex flex-wrap gap-2 border-b border-white/10 px-4 py-3 sm:px-5">{(["All","New","Contacted","Qualified","Follow-up"] as Status[]).map(s=><button key={s} onClick={()=>setFilter(s)} className={`rounded-full border px-3 py-1.5 text-[10px] transition ${filter===s?"border-emerald-300/40 bg-emerald-300/10 text-emerald-200":"border-white/10 text-white/45 hover:text-white"}`}>{s}</button>)}</div>
          <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left"><thead className="bg-white/[.025] text-[9px] uppercase tracking-[.16em] text-white/35"><tr><th className="px-5 py-3 font-medium">Lead</th><th className="px-4 py-3 font-medium">Requirement</th><th className="px-4 py-3 font-medium">Budget</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium">Received</th></tr></thead><tbody>{visible.map(lead=><tr key={lead.id} className="border-t border-white/[.06]"><td className="px-5 py-4"><p className="text-xs font-semibold">{lead.name}</p><p className="mt-1 text-[10px] text-white/35">{lead.id} · {lead.area}</p></td><td className="px-4 py-4"><p className="text-xs text-white/75">{lead.type}</p><p className="mt-1 text-[10px] text-white/35">via {lead.source}</p></td><td className="px-4 py-4 text-xs text-white/70">{lead.budget}</td><td className="px-4 py-4"><span className={`rounded-full border px-2.5 py-1 text-[9px] ${statusStyle[lead.status]}`}>{lead.status}</span></td><td className="px-4 py-4 text-[10px] text-white/40">{lead.age}</td></tr>)}</tbody></table>{visible.length===0&&<p className="px-5 py-12 text-center text-xs text-white/40">No sample leads match that search.</p>}</div>
          <div className="flex items-center gap-2 border-t border-white/10 px-5 py-3 text-[10px] text-white/35"><Filter size={13}/> Filters change this demo only. No records are created or updated.</div>
        </section>
        <div className="mt-6 grid gap-3 sm:grid-cols-2"><div className="rounded-2xl border border-white/10 bg-white/[.025] p-5"><p className="text-[10px] uppercase tracking-[.18em] text-emerald-200">Workflow concept</p><p className="mt-2 text-sm font-semibold">Enquiry → validation → customer match → lead record</p><p className="mt-2 text-xs leading-5 text-white/40">A connected workflow can reduce repeated data entry and keep the pipeline consistent.</p></div><div className="rounded-2xl border border-white/10 bg-white/[.025] p-5"><p className="text-[10px] uppercase tracking-[.18em] text-emerald-200">Want to test intake?</p><p className="mt-2 text-sm font-semibold">Try the public enquiry form</p><p className="mt-2 text-xs leading-5 text-white/40">Submit a sample request to see the intake experience. It requires the live workflow to be online.</p><Link href="/enquire" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-emerald-200 hover:text-emerald-100">Open enquiry form <ArrowUpRight size={14}/></Link></div></div>
        <footer className="py-8 text-center text-[9px] tracking-[.18em] text-white/25">MN SIGNAL · LEADOS DEMO</footer>
      </div>
    </main>
  );
}
