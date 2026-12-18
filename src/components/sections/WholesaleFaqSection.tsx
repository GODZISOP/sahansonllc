"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HelpCircle, Plus, Minus, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/animation";
import { scrollToSection } from "@/lib/scroll";

interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const WHOLESALE_FAQS: FaqItem[] = [
  {
    id: "brand-loa",
    category: "Compliance",
    question: "Do you provide authentic brand invoices & LOAs for Amazon ungating?",
    answer:
      "Yes. Every wholesale allocation through Shah & Son LLC is sourced directly from authorized US brands or tier-1 distributors. We supply itemized commercial invoices matching your LLC details and Brand Letters of Authorization (LOA) where required for category ungating.",
  },
  {
    id: "moq-budget",
    category: "Minimums",
    question: "What is the minimum order quantity (MOQ) to open a wholesale account?",
    answer:
      "Initial test allocations start at $3,500 per PO or category MOQs between 18 and 60 units per ASIN. Once your reseller permit is verified, you receive weekly Keepa-audited stock sheets with landed FBA fee and net ROI breakdowns.",
  },
  {
    id: "fba-prep",
    category: "Logistics",
    question: "How fast does 48-hour FBA prep and shipping work?",
    answer:
      "Inventory arriving at our California, Texas, New Jersey, or Florida prep hubs is inspected, FNSKU-labeled, poly-bagged if needed, and case-packed within 48 business hours before LTL or UPS partnered-carrier routing straight into Amazon FCs.",
  },
  {
    id: "buy-box-roi",
    category: "Margins",
    question: "How do you verify Buy Box share and net ROI before we place a PO?",
    answer:
      "Every SKU on our active sheet is audited across 90-day Keepa velocity, historical Buy Box rotation, Amazon in-stock rate, referral + FBA pick/pack fees, and MAP compliance — targeting 24% to 34% net margin after prep.",
  },
  {
    id: "reseller-docs",
    category: "Onboarding",
    question: "What documents do I need to get approved with Shah & Son LLC?",
    answer:
      "You will need an active US LLC (or registered business entity), a valid State Resale Certificate / Sales Tax ID, an active Amazon Professional Seller Central account, and a business domain email.",
  },
  {
    id: "map-protection",
    category: "Brand Safety",
    question: "How do you protect brands from price erosion and unauthorized sellers?",
    answer:
      "We enforce strict MAP pricing agreements, limit distribution to vetted Amazon wholesale partners, monitor listing hijackers, and maintain clean supply-chain documentation across all 50 US states.",
  },
];

export function WholesaleFaqSection({ showContactCta = true }: { showContactCta?: boolean }) {
  const [openId, setOpenId] = useState<string>(WHOLESALE_FAQS[0].id);

  return (
    <section
      id="faqs"
      aria-label="Amazon Wholesale Frequently Asked Questions"
      className="relative z-50 -mt-10 rounded-t-[30px] sm:rounded-t-[44px] border-t border-slate-900/[0.08] bg-background py-20 sm:py-24 shadow-[0_-28px_72px_-16px_rgba(14,17,23,0.18)]"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Intro Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-accent-strong shadow-xs">
                <HelpCircle className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Wholesale FAQs</span>
              </div>

              <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-foreground">
                Clear answers before your first PO.
              </h2>

              <p className="mt-3.5 max-w-md text-[14.5px] leading-relaxed text-ink-secondary">
                Everything Amazon wholesale partners ask about brand
                authorizations, Keepa margin audits, MOQs, and our 48-hour US
                FBA prep hubs.
              </p>

              {showContactCta && (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection("contact")}
                    className="group inline-flex h-11 items-center gap-2 rounded-full bg-obsidian px-5 text-[13px] font-semibold text-white shadow-[0_14px_28px_-12px_rgba(14,17,23,0.45)] transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span>Ask Our Sourcing Desk</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-accent transition-colors group-hover:text-white"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Interactive Accordion List */}
          <div className="flex flex-col gap-3 lg:col-span-7">
            {WHOLESALE_FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={cn(
                    "overflow-hidden rounded-[22px] border transition-colors duration-200",
                    isOpen
                      ? "border-accent/40 bg-white shadow-[0_18px_40px_-24px_rgba(14,17,23,0.16)]"
                      : "border-slate-900/[0.08] bg-white/75 hover:border-slate-900/20 hover:bg-white"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-strong">
                        {item.category}
                      </span>
                      <h3 className="mt-1 text-[15.5px] sm:text-[16.5px] font-semibold leading-snug tracking-tight text-foreground">
                        {item.question}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                        isOpen
                          ? "border-obsidian bg-obsidian text-accent"
                          : "border-slate-900/12 bg-surface-muted text-foreground"
                      )}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: MOTION_DURATION.fast,
                          ease: MOTION_EASE.out,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-900/[0.06] px-5 pb-5 pt-3.5 sm:px-6 sm:pb-6">
                          <p className="text-[14px] leading-relaxed text-ink-secondary">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
