import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Bot, Database, GitBranch, Inbox, LayoutDashboard, ShieldCheck, Workflow } from "lucide-react";

const capabilities = [
  { icon: Inbox, number: "01", title: "Capture every enquiry", body: "Bring website forms and incoming requests into one consistent intake flow, with validation at the edge." },
  { icon: GitBranch, number: "02", title: "Route the right work", body: "Apply simple rules to identify valid enquiries, match existing contacts and create the next task." },
  { icon: Database, number: "03", title: "Keep one source of truth", body: "Store customer and lead records in a central database instead of scattering them across spreadsheets." },
  { icon: LayoutDashboard, number: "04", title: "Make progress visible", body: "Give the team a clear workspace to review leads, update statuses and manage follow-ups." },
];

const stack = ["Next.js", "Supabase", "n8n", "Vercel"];

export default function ShowcasePage() {
  return (
    <main className="min-h-screen bg-[#080b0a] text-white">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <header className="flex items-center justify-between border-b border-white/10 pb-6"><Link href="/links" className="inline-flex items-center gap-2 text-xs text-white/55 hover:text-white"><ArrowLeft size={15}/> MN SIGNAL</Link><span className="text-[10px] uppercase tracking-[.2em] text-white/35">Showcase / 01</span></header>
        <section className="grid gap-10 py-20 md:grid-cols-[1.15fr_.85fr] md:items-end md:py-28">
          <div><p className="text-[10px] font-semibold uppercase tracking-[.25em] text-emerald-300">Built around real workflows</p><h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-7xl">Make the work<br/><span className="text-white/35">flow better.</span></h1></div>
          <p className="max-w-md text-sm leading-7 text-white/55 md:pb-2">We design connected systems that reduce manual handoffs and make everyday operations easier to manage. Start with one useful workflow. Expand only when it proves its value.</p>
        </section>
        <section className="grid gap-3 sm:grid-cols-2">
          {capabilities.map(({icon:Icon,number,title,body}) => <article key={number} className="rounded-2xl border border-white/10 bg-white/[.035] p-6 sm:p-8"><div className="flex items-center justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-300/10 text-emerald-200"><Icon size={19}/></span><span className="text-xs tabular-nums text-white/25">{number}</span></div><h2 className="mt-9 text-xl font-semibold">{title}</h2><p className="mt-3 max-w-sm text-sm leading-6 text-white/50">{body}</p></article>)}
        </section>
        <section className="mt-14 rounded-3xl border border-emerald-300/15 bg-[linear-gradient(135deg,rgba(16,185,129,.09),rgba(255,255,255,.025))] p-7 sm:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center"><div><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-emerald-200">Featured concept</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">LeadOS · Real estate</h2><p className="mt-3 max-w-xl text-sm leading-6 text-white/55">A sample lead operations workspace: enquiry intake, customer matching, lead records and a clear pipeline. The public demo uses fictional records only.</p><div className="mt-5 flex flex-wrap gap-2">{stack.map((item)=><span key={item} className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-white/55">{item}</span>)}</div></div><Link href="/demos/real-estate" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-300 px-5 py-3 text-xs font-semibold text-[#07100c] transition hover:bg-emerald-200">Explore demo <ArrowUpRight size={15}/></Link></div>
        </section>
        <section className="mt-14 flex flex-col gap-4 border-t border-white/10 py-9 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-lg font-semibold">Have a repetitive process in mind?</p><p className="mt-1 text-sm text-white/45">Let’s find the smallest useful automation to start with.</p></div><Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-200 hover:text-emerald-100">Talk to MN Signal <ArrowUpRight size={15}/></Link></section>
      </div>
    </main>
  );
}
