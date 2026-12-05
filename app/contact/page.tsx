import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle, Workflow } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#080b0a] text-white">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-5 py-8 sm:px-8">
        <header className="flex items-center justify-between border-b border-white/10 pb-6"><Link href="/links" className="inline-flex items-center gap-2 text-xs text-white/55 hover:text-white"><ArrowLeft size={15}/> MN SIGNAL</Link><span className="text-[10px] uppercase tracking-[.2em] text-white/35">Contact</span></header>
        <section className="grid flex-1 gap-12 py-20 md:grid-cols-[1fr_.8fr] md:items-center md:py-28">
          <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-emerald-300">Start with the bottleneck</p><h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-7xl">What keeps<br/>your team<br/><span className="text-white/35">busy?</span></h1><p className="mt-6 max-w-md text-sm leading-7 text-white/55">Tell us about the repetitive handoff, missed follow-up or scattered process. We’ll start by understanding the workflow before suggesting an automation.</p></div>
          <div className="space-y-3">
            <Link href="/enquire" className="group block rounded-2xl border border-emerald-300/20 bg-emerald-300/[.07] p-6 transition hover:border-emerald-300/40"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-300/10 text-emerald-200"><Workflow size={19}/></span><h2 className="mt-6 text-lg font-semibold">Try the enquiry workflow</h2><p className="mt-2 text-xs leading-5 text-white/45">See a sample customer intake experience built for lead operations.</p><span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-emerald-200">Open demo form <ArrowUpRight size={14}/></span></Link>
            <a href="https://www.linkedin.com/messaging/" target="_blank" rel="noreferrer" className="group block rounded-2xl border border-white/10 bg-white/[.035] p-6 transition hover:border-white/20 hover:bg-white/[.06]"><span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white/70"><MessageCircle size={18}/></span><h2 className="mt-6 text-lg font-semibold">Connect on LinkedIn</h2><p className="mt-2 text-xs leading-5 text-white/45">Open LinkedIn to start a conversation. Add your direct profile URL to this page before sharing it widely.</p><span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white/70">Open LinkedIn <ArrowUpRight size={14}/></span></a>
          </div>
        </section>
        <footer className="border-t border-white/10 py-6 text-[10px] tracking-[.15em] text-white/30">MN SIGNAL · PRACTICAL AUTOMATION, BUILT AROUND YOUR WORK</footer>
      </div>
    </main>
  );
}
