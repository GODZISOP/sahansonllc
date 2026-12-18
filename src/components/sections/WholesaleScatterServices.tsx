"use client";

import { ScatterList, type ScatterItem } from "@/components/ui/scatter-list";

const WHOLESALE_SERVICES: ScatterItem[] = [
  {
    title: "Brand Direct Accounts",
    note: "Authorized wholesale partnerships opened directly with US manufacturers.",
    href: "/contact",
  },
  {
    title: "90-Day Keepa Audits",
    note: "SKU-level velocity, Buy Box history & landed FBA fee verification.",
    href: "/#wholesale-products",
  },
  {
    title: "48-Hr US FBA Prep",
    note: "Receiving, FNSKU labeling, poly-bagging & case-pack compliance.",
    href: "/contact",
  },
  {
    title: "Buy Box Velocity",
    note: "94%+ average Buy Box share across vetted Prime wholesale listings.",
    href: "/#wholesale-products",
  },
  {
    title: "MAP Price Governance",
    note: "Strict minimum advertised pricing & brand equity protection.",
    href: "/#faqs",
  },
  {
    title: "LOA & Invoice Desk",
    note: "Itemized commercial invoices & Brand Letters of Authorization.",
    href: "/#faqs",
  },
  {
    title: "4-Hub US Routing",
    note: "California, Texas, New Jersey & Florida coast-to-coast LTL lanes.",
    href: "/#workflow-reels",
  },
  {
    title: "Automated Reorders",
    note: "Predictable 30-day replenishment loops keeping winning ASINs in stock.",
    href: "/contact",
  },
  {
    title: "Category Ungating",
    note: "Compliant distributor documentation for Beauty, Grocery, Home & Audio.",
    href: "/contact",
  },
];

export function WholesaleScatterServices() {
  return (
    <section
      id="services"
      aria-label="Shah & Son Amazon Wholesale Services"
      className="relative z-30 w-full overflow-hidden border-t border-white/[0.06] bg-[#090B10] bg-[radial-gradient(125%_75%_at_50%_118%,rgba(255,122,0,0.22)_0%,#141822_42%,transparent_76%),linear-gradient(180deg,#090B10_0%,#0D1017_100%)] text-white"
    >
      <ScatterList
        items={WHOLESALE_SERVICES}
        duration={1}
        stretch={1}
        blur={1}
        aberration={1}
        shuffleOnWheel={false}
        className="w-full"
      >
        <div className="pointer-events-none absolute left-[4vw] sm:left-[3vw] top-[3vh] sm:top-[3.5vh] z-10 flex max-w-[58vw] sm:max-w-none items-start sm:items-center gap-2 text-[12.5px] sm:text-[14px] leading-4.5 sm:leading-5 font-medium">
          <span className="mt-1 sm:mt-0 h-2 w-2 shrink-0 rounded-full bg-accent" />
          <span>
            Wholesale Services.{" "}
            <span className="hidden sm:inline text-white/55">
              Click anywhere or toggle Scatter / List.
            </span>
          </span>
        </div>
      </ScatterList>
    </section>
  );
}
