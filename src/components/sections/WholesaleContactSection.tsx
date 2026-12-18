"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Loader2,
  User,
} from "lucide-react";
import { cn } from "@/lib/cn";

const INQUIRY_TYPES = [
  "Wholesale Account Application",
  "SKU / Pallet Allocation",
  "Brand Direct Partnership",
  "48-Hr US FBA Prep",
] as const;

const BUDGET_TIERS = [
  "$3,500 – $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000+",
] as const;

export function WholesaleContactSection() {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [budget, setBudget] = useState<string>(BUDGET_TIERS[0]);
  const [targetCategory, setTargetCategory] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");

    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill in your name, business email, and inquiry details.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName,
          email,
          phone,
          inquiryType,
          budget,
          targetCategory,
          message,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? "Unable to submit inquiry. Please try again.");
        return;
      }

      setSubmittedRef(data.referenceId ?? "SHAH-VERIFIED");
      setFullName("");
      setCompanyName("");
      setEmail("");
      setPhone("");
      setTargetCategory("");
      setMessage("");
    } catch {
      setErrorMsg("Network error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      aria-label="Shah & Son LLC Wholesale Contact"
      className="relative z-50 border-t border-slate-900/[0.08] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-10">
        {/* Section Editorial Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
              Shah &amp; Son LLC · Partner Desk
            </p>
            <h2 className="mt-2 text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-foreground">
              Start your wholesale account.
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-background px-3.5 py-1.5 font-mono text-[11px] font-medium text-foreground">
            <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>24-Hr US Business Response</span>
          </div>
        </div>

        {/* 2-Column Layout: Obsidian Info Card + White Inquiry Form */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: Dark Obsidian Wholesale Desk Card */}
          <aside className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-obsidian p-7 sm:p-8 text-white shadow-[0_26px_60px_-24px_rgba(14,17,23,0.55)] lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-accent/20 blur-3xl"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Authorized US Distribution
              </span>

              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                Direct Brand &amp; FBA Allocation Desk
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/70">
                Submit your LLC and reseller permit details to receive weekly
                Keepa-audited stock sheets, wholesale unit pricing, and 48-hour
                FBA prep scheduling.
              </p>

              <div className="mt-7 space-y-4 border-t border-white/10 pt-6 text-[13.5px]">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-accent">
                    <User className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-white/50">
                      Managing Partner · Shah &amp; Son LLC
                    </p>
                    <p className="font-semibold text-white">
                      Bilal Qureshi
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-accent">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-white/50">
                      Wholesale Desk
                    </p>
                    <a
                      href="mailto:info@shahandsonllc.com"
                      className="font-medium text-white hover:text-accent transition-colors"
                    >
                      info@shahandsonllc.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-accent">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-white/50">
                      Direct Partner Line
                    </p>
                    <a
                      href="tel:+966595405624"
                      className="font-mono font-medium text-white hover:text-accent transition-colors"
                    >
                      +966 59 540 5624
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-accent">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-white/50">
                      US FBA Prep Network
                    </p>
                    <p className="text-white/85">
                      California · Texas · New Jersey · Florida
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Onboarding Steps Mini-Strip */}
            <div className="relative mt-8 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-center">
              <div>
                <p className="font-mono text-[10px] font-semibold text-accent">
                  01
                </p>
                <p className="mt-0.5 text-[11px] text-white/80">
                  Verify LLC
                </p>
              </div>
              <div className="border-x border-white/10">
                <p className="font-mono text-[10px] font-semibold text-accent">
                  02
                </p>
                <p className="mt-0.5 text-[11px] text-white/80">
                  Review Sheet
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] font-semibold text-accent">
                  03
                </p>
                <p className="mt-0.5 text-[11px] text-white/80">
                  48h FBA Prep
                </p>
              </div>
            </div>
          </aside>

          {/* RIGHT: Clean Editorial Wholesale Inquiry Form */}
          <div className="rounded-[28px] border border-slate-900/[0.08] bg-background/70 p-6 sm:p-8 lg:col-span-7">
            {submittedRef ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex h-full min-h-[400px] flex-col items-center justify-center text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent-strong">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </span>
                <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-strong">
                  Reference {submittedRef}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                  Wholesale inquiry received
                </h3>
                <p className="mt-2 max-w-md text-sm text-ink-secondary">
                  Our US sourcing desk has logged your request and will send our
                  latest Keepa-audited stock sheet within 24 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="mt-6 rounded-full border border-slate-900/15 bg-white px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-obsidian hover:text-white"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-[12px] font-semibold text-foreground"
                    >
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Miller"
                      className="mt-1.5 h-11 w-full rounded-xl border border-slate-900/12 bg-white px-3.5 text-sm text-foreground placeholder:text-ink-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-[12px] font-semibold text-foreground"
                    >
                      Company / LLC Name
                    </label>
                    <div className="relative mt-1.5">
                      <Building2
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
                        aria-hidden="true"
                      />
                      <input
                        id="contact-company"
                        name="companyName"
                        type="text"
                        autoComplete="organization"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Apex Retail Group LLC"
                        className="h-11 w-full rounded-xl border border-slate-900/12 bg-white pl-10 pr-3.5 text-sm text-foreground placeholder:text-ink-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12px] font-semibold text-foreground"
                    >
                      Business Email <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="buyers@apexretail.com"
                      className="mt-1.5 h-11 w-full rounded-xl border border-slate-900/12 bg-white px-3.5 text-sm text-foreground placeholder:text-ink-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[12px] font-semibold text-foreground"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 234-5678"
                      className="mt-1.5 h-11 w-full rounded-xl border border-slate-900/12 bg-white px-3.5 text-sm text-foreground placeholder:text-ink-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-inquiryType"
                      className="block text-[12px] font-semibold text-foreground"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="contact-inquiryType"
                      name="inquiryType"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-xl border border-slate-900/12 bg-white px-3.5 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    >
                      {INQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-[12px] font-semibold text-foreground"
                    >
                      Initial PO Budget
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-xl border border-slate-900/12 bg-white px-3.5 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    >
                      {BUDGET_TIERS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-category"
                    className="block text-[12px] font-semibold text-foreground"
                  >
                    Target Category or ASIN (Optional)
                  </label>
                  <input
                    id="contact-category"
                    name="targetCategory"
                    type="text"
                    value={targetCategory}
                    onChange={(e) => setTargetCategory(e.target.value)}
                    placeholder="e.g. Home & Kitchen, Beauty, or ASIN B09X-482K1"
                    className="mt-1.5 h-11 w-full rounded-xl border border-slate-900/12 bg-white px-3.5 text-sm text-foreground placeholder:text-ink-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[12px] font-semibold text-foreground"
                  >
                    Wholesale Requirements <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your Amazon Seller Central storefront, reseller permit state, and preferred categories..."
                    className="mt-1.5 w-full rounded-xl border border-slate-900/12 bg-white p-3.5 text-sm text-foreground placeholder:text-ink-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-500/25 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-[11.5px] text-ink-secondary">
                    Protected by NDA · Reseller permit verified upon onboarding.
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={cn(
                      "group inline-flex h-11 items-center gap-2 rounded-full bg-obsidian px-6 text-[13.5px] font-semibold text-white shadow-[0_14px_28px_-12px_rgba(14,17,23,0.45)] transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                      submitting && "cursor-not-allowed opacity-70"
                    )}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Wholesale Inquiry</span>
                        <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
