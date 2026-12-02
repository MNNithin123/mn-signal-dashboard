"use client";

import { useState } from "react";
import { ArrowUpRight, Building2, CheckCircle2, LoaderCircle, ShieldCheck } from "lucide-react";

type FormState = {
  customer_name: string;
  phone: string;
  email: string;
  budget_inr: string;
  preferred_locality: string;
  property_type: string;
  bedrooms: string;
  message: string;
  consent_to_contact: boolean;
  website: string;
};

const initialForm: FormState = {
  customer_name: "",
  phone: "",
  email: "",
  budget_inr: "",
  preferred_locality: "",
  property_type: "Apartment",
  bedrooms: "",
  message: "",
  consent_to_contact: false,
  website: "",
};

export default function EnquiryPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/public-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: form.customer_name,
          phone: form.phone,
          email: form.email,
          budget_inr: form.budget_inr,
          preferred_locality: form.preferred_locality,
          property_type: form.property_type,
          bedrooms: form.bedrooms,
          message: form.message,
          consent_to_contact: form.consent_to_contact,
          website: form.website,
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "We couldn't submit your enquiry. Please try again.");
      }

      setSubmitted(true);
      setForm(initialForm);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = "mt-2 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/15";
  const labelClass = "block text-xs font-medium tracking-wide text-white/70";

  return (
    <main className="min-h-screen bg-[#080b0a] text-white">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 py-10 md:grid-cols-[0.9fr_1.1fr] md:px-10">
        <section className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] font-semibold tracking-[0.22em] text-emerald-300">
            <Building2 size={13} /> AARAV ESTATES
          </div>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.28em] text-white/40">Find a place that feels right</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Your next move
            <span className="block text-emerald-300">starts here.</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/55">
            Tell us what you’re looking for. Our property team will review your requirements and get back to you.
          </p>
          <div className="mt-10 hidden items-center gap-3 text-xs text-white/45 md:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]"><ShieldCheck size={16} className="text-emerald-300" /></span>
            Your details are used to manage this property enquiry.
          </div>
        </section>

        <section className="w-full rounded-3xl border border-white/10 bg-[#111715] p-5 shadow-2xl shadow-black/30 sm:p-8">
          {submitted ? (
            <div className="flex min-h-[480px] flex-col items-center justify-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300"><CheckCircle2 size={30} /></span>
              <h2 className="mt-6 text-2xl font-semibold">Enquiry received</h2>
              <p className="mt-3 max-w-sm text-sm leading-6 text-white/55">Thanks for sharing your requirements. The property team can now review your enquiry.</p>
              <button onClick={() => setSubmitted(false)} className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-xs font-semibold text-white/80 transition hover:bg-white/5">
                Send another enquiry <ArrowUpRight size={14} />
              </button>
            </div>
          ) : (
            <>
              <div className="mb-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald-300">Property enquiry</p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight">Let’s understand what you need.</h2>
                <p className="mt-2 text-xs text-white/40">Fields marked * are required.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className={labelClass}>Full name *
                    <input className={inputClass} required maxLength={120} autoComplete="name" value={form.customer_name} onChange={(e) => update("customer_name", e.target.value)} placeholder="Your name" />
                  </label>
                  <label className={labelClass}>Mobile number *
                    <input className={inputClass} required type="tel" inputMode="tel" autoComplete="tel" maxLength={16} pattern="(?:\+91[ -]?)?[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number, optionally starting with +91." value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+91 98765 43210" />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className={labelClass}>Email address
                    <input className={inputClass} type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" />
                  </label>
                  <label className={labelClass}>Preferred locality
                    <input className={inputClass} maxLength={120} value={form.preferred_locality} onChange={(e) => update("preferred_locality", e.target.value)} placeholder="e.g. Kondapur" />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className={labelClass}>Property type
                    <select className={inputClass} value={form.property_type} onChange={(e) => update("property_type", e.target.value)}>
                      <option className="bg-[#111715]" value="Apartment">Apartment</option>
                      <option className="bg-[#111715]" value="Villa">Villa</option>
                      <option className="bg-[#111715]" value="Independent House">Independent house</option>
                      <option className="bg-[#111715]" value="Plot">Plot</option>
                      <option className="bg-[#111715]" value="Commercial">Commercial</option>
                      <option className="bg-[#111715]" value="Other">Other</option>
                    </select>
                  </label>
                  <label className={labelClass}>Bedrooms
                    <select className={inputClass} value={form.bedrooms} onChange={(e) => update("bedrooms", e.target.value)}>
                      <option className="bg-[#111715]" value="">Not specified</option>
                      {[1, 2, 3, 4, 5].map((n) => <option className="bg-[#111715]" key={n} value={String(n)}>{n} BHK</option>)}
                    </select>
                  </label>
                </div>

                <label className={labelClass}>Approximate budget (₹)
                  <input className={inputClass} type="number" min="0" max="10000000000" step="100000" inputMode="numeric" value={form.budget_inr} onChange={(e) => update("budget_inr", e.target.value)} placeholder="e.g. 7500000" />
                </label>

                <label className={labelClass}>Tell us a little more
                  <textarea className={inputClass + " min-h-24 resize-y"} maxLength={1000} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Share any must-haves, preferred areas or questions..." />
                </label>

                <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-white/55">
                  <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-emerald-400" checked={form.consent_to_contact} onChange={(e) => update("consent_to_contact", e.target.checked)} />
                  I agree that Aarav Estates may contact me about this enquiry.
                </label>

                <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
                  <label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => update("website", e.target.value)} /></label>
                </div>

                {error && <p role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-xs text-rose-200">{error}</p>}

                <button disabled={submitting} type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-300 px-5 py-4 text-sm font-semibold text-[#07100c] transition hover:bg-emerald-200 disabled:cursor-not-allowed disabled:opacity-60">
                  {submitting ? <><LoaderCircle size={16} className="animate-spin" /> Sending enquiry…</> : <>Submit enquiry <ArrowUpRight size={16} /></>}
                </button>
                <p className="text-center text-[10px] leading-5 text-white/30">Please share only information relevant to your property enquiry. Contact permission is optional.</p>
              </form>
            </>
          )}
        </section>
        <footer className="text-[10px] tracking-wide text-white/25 md:col-span-2">POWERED BY MN SIGNAL LEADOS</footer>
      </div>
    </main>
  );
}
