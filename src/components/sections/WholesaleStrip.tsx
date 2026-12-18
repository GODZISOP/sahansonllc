"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Boxes, FileCheck2, LineChart, Truck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const WHOLESALE_PILLARS = [
  {
    code: "01",
    title: "Brand Direct Sourcing",
    description:
      "Authorized wholesale accounts opened directly with US manufacturers and tier-1 distributors.",
    icon: FileCheck2,
  },
  {
    code: "02",
    title: "Catalog & Margin Audits",
    description:
      "SKU-level Keepa velocity, Buy Box stability, and landed FBA fee verification before every PO.",
    icon: LineChart,
  },
  {
    code: "03",
    title: "Prep & FBA Compliance",
    description:
      "48-hour receiving, FNSKU labeling, poly-bagging, and case-pack routing to Amazon fulfillment centers.",
    icon: Boxes,
  },
  {
    code: "04",
    title: "Scalable Reorder Loops",
    description:
      "Automated inventory velocity tracking so winning ASINs stay in stock without over-storage fees.",
    icon: Truck,
  },
] as const;

export function WholesaleStrip() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-s5-heading]",
        { y: 48, opacity: 0.15, rotationX: 10 },
        {
          y: 0,
          opacity: 1,
          rotationX: 0,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            end: "top 38%",
            scrub: 0.55,
          },
        }
      );

      const cards = gsap.utils.toArray<HTMLElement>("[data-s5-card]");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 64 + i * 18, scale: 0.94, opacity: 0.25 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 92%",
              end: "top 24%",
              scrub: 0.6,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative z-50 -mt-10 rounded-t-[30px] sm:rounded-t-[44px] border-t border-slate-900/[0.08] bg-white py-20 sm:py-24 shadow-[0_-28px_72px_-20px_rgba(14,17,23,0.18)]"
    >
      <div className="perspective-stage mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div data-s5-heading className="will-change-transform">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
              Amazon Wholesale Infrastructure
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
              Built for repeatable US wholesale velocity.
            </h2>
          </div>
          <p
            data-s5-heading
            className="max-w-md text-sm text-ink-secondary will-change-transform"
          >
            Every workflow inside Shah &amp; Son LLC is engineered around
            authorized supply chains, protected brand equity, and measurable net
            ROI.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHOLESALE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.code}
                data-s5-card
                className="group flex h-full flex-col justify-between rounded-[22px] border border-slate-900/[0.07] bg-background/75 p-6 transition-[border-color,background-color,box-shadow] duration-200 hover:border-accent/40 hover:bg-white hover:shadow-[0_20px_44px_-24px_rgba(14,17,23,0.18)] will-change-transform"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-obsidian text-accent">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-medium text-ink-subtle">
                      {pillar.code}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[16px] font-semibold tracking-tight text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink-secondary">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-1 text-[12px] font-semibold text-foreground opacity-75 transition-opacity group-hover:opacity-100">
                  <span>Amazon Wholesale Standard</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-accent"
                    aria-hidden="true"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
