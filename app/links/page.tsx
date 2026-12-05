import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Blocks, Bot, BriefcaseBusiness, Github, Linkedin, MessageCircle, Workflow } from "lucide-react";

const links = [
  { href: "/showcase", eyebrow: "WHAT WE BUILD", title: "Explore the showcase", detail: "Lead systems and practical automations.", icon: Blocks },
  { href: "/demos/real-estate", eyebrow: "INTERACTIVE DEMO", title: "See LeadOS in action", detail: "Explore a sample real-estate lead workspace.", icon: Workflow },
  { href: "/enquire", eyebrow: "TRY THE FLOW", title: "Submit a sample enquiry", detail: "See how a website enquiry enters a lead workflow.", icon: MessageCircle },
  { href: "/contact", eyebrow: "LET'S TALK", title: "Start a conversation", detail: "Discuss a repetitive process worth automating.", icon: BriefcaseBusiness },
];

export default function LinksPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b0a] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,.13),transparent_48%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-2xl flex-col px-5 py-12 sm:px-8">
        <header className="flex items-center justify-between">
          <Link href="/links" className="text-sm font-bold tracking-[.22em]">MN<span className="text-emerald-300">.</span>SIGNAL</Link>
          <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[.2em] text-white/45">Independent automation studio</span>
        </header>
        <section className="pb-9 pt-20 sm:pt-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[.07] px-3 py-2 text-[10px] font-semibold uppercase tracking-[.2em] text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Systems that move work forward</div>
          <h1 className="max-w-xl text-5xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-6xl">Less busywork.<br/><span className="text-white/40">More signal.</span></h1>
          <p className="mt-6 max-w-lg text-sm leading-7 text-white/55 sm:text-base">MN Signal builds practical automation systems that help teams capture enquiries, organise leads and keep follow-ups from slipping through the cracks.</p>
          <div className="mt-8 flex flex-wrap gap-2 text-[10px] uppercase tracking-[.16em] text-white/40"><span className="rounded-full border border-white/10 px-3 py-2">AI + Automation</span><span className="rounded-full border border-white/10 px-3 py-2">Lead Operations</span><span className="rounded-full border border-white/10 px-3 py-2">Workflow Design</span></div>
        </section>
        <section className="space-y-3" aria-label="MN Signal links">
          {links.map(({href,eyebrow,title,detail,icon:Icon},i) => (
            <Link key={href} href={href} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.035] p-4 transition hover:-translate-y-0.5 hover:border-emerald-300/35 hover:bg-white/[.06] sm:p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/20 text-emerald-200"><Icon size={19}/></span>
              <span className="min-w-0 flex-1"><span className="block text-[9px] font-semibold tracking-[.2em] text-emerald-200/75">{eyebrow}</span><span className="mt-1 block text-base font-semibold">{title}</span><span className="mt-1 block text-xs text-white/45">{detail}</span></span>
              <ArrowUpRight size={18} className="shrink-0 text-white/35 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-200"/>
            </Link>
          ))}
        </section>
        <footer className="mt-auto flex items-center justify-between gap-4 pt-16 text-[10px] tracking-[.12em] text-white/30"><span>© {new Date().getFullYear()} MN SIGNAL</span><Link href="/showcase" className="inline-flex items-center gap-2 hover:text-white/70">Explore the work <ArrowDownRight size={13}/></Link></footer>
      </div>
    </main>
  );
}
