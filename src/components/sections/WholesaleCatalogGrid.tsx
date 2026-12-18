"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  PackageCheck,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { scrollToSection } from "@/lib/scroll";
import {
  WHOLESALE_PRODUCTS,
  type WholesaleProduct,
} from "@/lib/products";

gsap.registerPlugin(ScrollTrigger);

const CARD_ANGLES = [
  { startRot: -9, endRot: -3.2, xShift: -28 },
  { startRot: 8, endRot: 2.8, xShift: 32 },
  { startRot: -7.5, endRot: -2.4, xShift: -22 },
  { startRot: 7.5, endRot: 3.4, xShift: 26 },
  { startRot: -8, endRot: -2.8, xShift: -26 },
  { startRot: 7, endRot: 2.4, xShift: 22 },
] as const;

interface OriginRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export function WholesaleCatalogGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<{
    product: WholesaleProduct;
    rect: OriginRect;
  } | null>(null);
  const [qtyMultiplier, setQtyMultiplier] = useState(1);

  useEffect(() => {
    const section = sectionRef.current;
    const inner = innerRef.current;
    if (!section || !inner) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-cat-heading]",
        { y: 40, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            end: "top 34%",
            scrub: 0.55,
          },
        }
      );

      // Each tilted card dynamically rotates & glides through its 3D angle as you scroll
      const cards = gsap.utils.toArray<HTMLElement>("[data-angled-card]", section);
      const mm = gsap.matchMedia();

      mm.add("(min-width: 640px)", () => {
        cards.forEach((card, idx) => {
          const cfg = CARD_ANGLES[idx % CARD_ANGLES.length];
          gsap.fromTo(
            card,
            {
              rotation: cfg.startRot,
              x: cfg.xShift * 1.4,
              y: 70,
              scale: 0.92,
              opacity: 0.45,
            },
            {
              rotation: cfg.endRot,
              x: cfg.xShift,
              y: 0,
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 96%",
                end: "top 26%",
                scrub: 0.6,
              },
            }
          );
        });
      });

      mm.add("(max-width: 639px)", () => {
        cards.forEach((card, idx) => {
          const cfg = CARD_ANGLES[idx % CARD_ANGLES.length];
          gsap.fromTo(
            card,
            {
              rotation: cfg.startRot * 0.45,
              x: 0,
              y: 44,
              scale: 0.94,
              opacity: 0.55,
            },
            {
              rotation: cfg.endRot * 0.45,
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 96%",
                end: "top 34%",
                scrub: 0.55,
              },
            }
          );
        });
      });

      gsap.fromTo(
        "[data-cat-banner]",
        { y: 60, scale: 0.96, opacity: 0.3 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-cat-banner]",
            start: "top 95%",
            end: "top 52%",
            scrub: 0.55,
          },
        }
      );

      gsap.to(inner, {
        y: -44,
        scale: 0.96,
        opacity: 0.55,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "bottom bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Lock body scroll & support Escape key while full-screen product view is open
  useEffect(() => {
    if (!expanded) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  const handleCardClick = (
    product: WholesaleProduct,
    el: HTMLButtonElement
  ) => {
    const r = el.getBoundingClientRect();
    setQtyMultiplier(1);
    setExpanded({
      product,
      rect: {
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
      },
    });
  };

  return (
    <section
      id="wholesale-products"
      ref={sectionRef}
      aria-label="Shah & Son Amazon Wholesale Catalog"
      className="relative z-40 -mt-10 w-full overflow-hidden rounded-t-[30px] sm:rounded-t-[44px] border-t border-slate-900/[0.08] bg-[#E3E5EA] py-20 sm:py-24 lg:py-28 text-foreground shadow-[0_-28px_72px_-16px_rgba(0,0,0,0.45)]"
    >
      {/* Subtle Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-dot-matrix absolute inset-0 opacity-35" />
        <div className="absolute -left-24 top-12 h-[420px] w-[420px] rounded-full bg-white/75 blur-[110px]" />
        <div className="absolute -right-20 bottom-16 h-[380px] w-[440px] rounded-full bg-accent/[0.1] blur-[120px]" />
      </div>

      <div
        ref={innerRef}
        className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10 will-change-transform"
      >
        {/* Top Editorial Two-Tone Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div data-cat-heading className="will-change-transform">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-strong">
              Shah &amp; Son LLC · Authorized US Catalog
            </p>
            <h2 className="mt-2.5 text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold leading-[1.01] tracking-[-0.04em]">
              <span className="block text-obsidian">our wholesale</span>
              <span className="block text-obsidian/45">bestsellers</span>
            </h2>
          </div>

          <div
            data-cat-heading
            className="flex flex-wrap items-center gap-2.5 will-change-transform"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-medium text-obsidian shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span>Scroll to Rotate Deck</span>
            </span>
            <span className="inline-flex items-center rounded-full border border-slate-900/10 bg-white/60 px-3.5 py-1.5 font-mono text-[11px] text-ink-secondary">
              Click any card to expand full screen
            </span>
          </div>
        </div>

        {/* =============================================================== */}
        {/* STACKED ALTERNATING ANGLED SCROLL-ROTATING PRODUCT CARDS        */}
        {/* =============================================================== */}
        <div className="mx-auto mt-14 flex max-w-[820px] flex-col items-center gap-8 sm:gap-4">
          {WHOLESALE_PRODUCTS.map((tile, idx) => (
            <button
              key={tile.id}
              type="button"
              data-angled-card
              onClick={(e) => handleCardClick(tile, e.currentTarget)}
              style={{
                backgroundColor: tile.bgHex,
                zIndex: 10 + idx,
              }}
              className={cn(
                "group relative grid w-full max-w-[680px] cursor-pointer grid-cols-1 overflow-hidden rounded-[28px] text-left transition-shadow duration-300 sm:grid-cols-12 sm:-mt-6 first:sm:mt-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent will-change-transform",
                tile.darkCard
                  ? "border border-white/15 shadow-[0_30px_68px_-22px_rgba(14,17,23,0.72)] hover:shadow-[0_36px_80px_-18px_rgba(255,122,0,0.35)]"
                  : "border border-black/[0.08] shadow-[0_26px_60px_-24px_rgba(14,17,23,0.28)] hover:shadow-[0_34px_75px_-20px_rgba(14,17,23,0.4)]"
              )}
            >
              {/* Left Text & Wholesale Metrics Column */}
              <div className="relative z-10 flex flex-col justify-between p-6 sm:col-span-6 sm:p-7">
                <div>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em]",
                      tile.badgeBorder,
                      tile.badgeText
                    )}
                  >
                    {tile.badge}
                  </span>

                  <h3
                    style={{ color: tile.titleColor }}
                    className="mt-3 text-[24px] sm:text-[28px] font-semibold leading-[1.08] tracking-[-0.03em]"
                  >
                    {tile.title}
                  </h3>

                  <p
                    className={cn(
                      "mt-2 text-[13px] font-medium",
                      tile.darkCard ? "text-white/75" : "text-obsidian/70"
                    )}
                  >
                    {tile.skuName}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <div
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-semibold backdrop-blur-md",
                      tile.darkCard
                        ? "border border-white/15 bg-white/10 text-white"
                        : "border border-slate-900/10 bg-white/85 text-obsidian shadow-xs"
                    )}
                  >
                    <span>{tile.wholesaleCost}</span>
                    <span className="opacity-40">·</span>
                    <span>{tile.moq}</span>
                  </div>

                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: tile.dotBg,
                      color: tile.dotIconColor,
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-full shadow-md transition-transform duration-300 group-hover:scale-110"
                  >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>

              {/* Right Studio Product Image */}
              <div className="relative min-h-[220px] sm:col-span-6 sm:min-h-[260px]">
                <Image
                  src={tile.image}
                  alt={tile.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 340px"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
              </div>
            </button>
          ))}
        </div>

        {/* =============================================================== */}
        {/* BOTTOM 2-COLUMN EDITORIAL WHOLESALE CASE BANNER                 */}
        {/* =============================================================== */}
        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div
            data-cat-banner
            className="group relative min-h-[280px] sm:min-h-[340px] overflow-hidden rounded-[26px] border border-black/[0.08] bg-[#151A24] lg:col-span-8 will-change-transform"
          >
            <Image
              src="/images/wholesale-banner-carton.jpg"
              alt="Hands packing authorized retail products into an Amazon wholesale FBA shipping carton"
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15"
            />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-obsidian/75 px-3.5 py-1.5 text-[11.5px] font-medium text-white backdrop-blur-md">
                <Boxes className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Direct Brand Case Packs · 48-Hr US FBA Prep</span>
              </div>
              <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10.5px] font-semibold text-white shadow-md">
                180+ Authorized Brands
              </span>
            </div>
          </div>

          <div
            data-cat-banner
            className="flex min-h-[280px] sm:min-h-[340px] flex-col justify-between rounded-[26px] border border-black/[0.06] bg-white p-7 sm:p-8 text-obsidian shadow-[0_20px_44px_-24px_rgba(14,17,23,0.16)] lg:col-span-4 will-change-transform"
          >
            <div>
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-accent-strong">
                Wholesale Allocation
              </p>
              <h3 className="mt-3 text-[22px] sm:text-[24px] font-semibold leading-[1.18] tracking-[-0.03em] text-obsidian">
                Partner once and never miss winning Amazon wholesale stock
                again.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ink-secondary">
                Get weekly Keepa-audited stock sheets, verified distributor
                invoices, and turnkey FBA prep routed across all 50 US states.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="group inline-flex items-center gap-2 rounded-full bg-obsidian px-5 py-2.5 text-[12.5px] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(14,17,23,0.55)] transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>build your case</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-accent transition-colors group-hover:text-white"
                  aria-hidden="true"
                />
              </button>

              <span className="font-mono text-[11px] font-semibold text-ink-secondary">
                MOQ $3.5k+
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* FULL-SCREEN EXPANDING CARD -> PRODUCT DETAIL PAGE OVERLAY         */}
      {/* ================================================================= */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            key={expanded.product.id}
            role="dialog"
            aria-modal="true"
            aria-label={expanded.product.skuName}
            initial={{
              top: expanded.rect.top,
              left: expanded.rect.left,
              width: expanded.rect.width,
              height: expanded.rect.height,
              borderRadius: 28,
            }}
            animate={{
              top: 0,
              left: 0,
              width: "100%",
              height: "100dvh",
              borderRadius: 0,
            }}
            exit={{
              top: expanded.rect.top,
              left: expanded.rect.left,
              width: expanded.rect.width,
              height: expanded.rect.height,
              borderRadius: 28,
              opacity: 0,
            }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="fixed z-[95] overflow-x-hidden overflow-y-auto bg-background text-foreground shadow-2xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.22 }}
              className="mx-auto max-w-[1260px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10"
            >
              {/* Top Bar: Back to Deck + ASIN + Dedicated Page Link */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setExpanded(null)}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-white px-4 py-2 text-xs font-semibold text-foreground shadow-xs transition-colors hover:bg-obsidian hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Wholesale Catalog</span>
                </button>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary">
                    ASIN {expanded.product.asin}
                  </span>
                  <Link
                    href={`/products/${expanded.product.id}`}
                    className="inline-flex items-center gap-1 rounded-full bg-obsidian px-3.5 py-1.5 text-[11.5px] font-semibold text-white hover:bg-accent transition-colors"
                  >
                    <span>Open Full URL</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* 2-Column Full-Screen Product Detail View */}
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
                <div
                  style={{ backgroundColor: expanded.product.bgHex }}
                  className={cn(
                    "relative aspect-square w-full overflow-hidden rounded-[32px] border shadow-[0_28px_65px_-28px_rgba(14,17,23,0.32)] lg:col-span-6",
                    expanded.product.darkCard
                      ? "border-white/12"
                      : "border-slate-900/[0.08]"
                  )}
                >
                  <div className="relative z-10 flex items-center justify-between p-6">
                    <span
                      style={{ color: expanded.product.titleColor }}
                      className="text-lg font-semibold tracking-tight"
                    >
                      {expanded.product.title}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-3 py-1 font-mono text-[10.5px] font-semibold uppercase",
                        expanded.product.badgeBorder,
                        expanded.product.badgeText
                      )}
                    >
                      {expanded.product.badge}
                    </span>
                  </div>

                  <Image
                    src={expanded.product.image}
                    alt={expanded.product.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-bottom"
                  />
                </div>

                <div className="flex flex-col lg:col-span-6">
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                    <span>{expanded.product.category}</span>
                  </div>

                  <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground">
                    {expanded.product.skuName}
                  </h2>

                  <p className="mt-3 text-[14.5px] leading-relaxed text-ink-secondary">
                    {expanded.product.description}
                  </p>

                  {/* 4 Key Wholesale KPI Cards */}
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-2xl border border-slate-900/[0.08] bg-white p-3.5">
                      <p className="text-[11px] text-ink-secondary">
                        Wholesale
                      </p>
                      <p className="mt-0.5 font-mono text-base font-semibold text-foreground">
                        {expanded.product.wholesaleCost}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-900/[0.08] bg-white p-3.5">
                      <p className="text-[11px] text-ink-secondary">Buy Box</p>
                      <p className="mt-0.5 font-mono text-base font-semibold text-foreground">
                        {expanded.product.buyBoxPrice}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-accent/30 bg-accent-soft p-3.5">
                      <p className="flex items-center gap-1 text-[11px] font-medium text-accent-strong">
                        <TrendingUp className="h-3 w-3" aria-hidden="true" />
                        Net ROI
                      </p>
                      <p className="mt-0.5 font-mono text-base font-semibold text-accent-strong">
                        {expanded.product.netRoi}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-900/[0.08] bg-white p-3.5">
                      <p className="text-[11px] text-ink-secondary">Velocity</p>
                      <p className="mt-0.5 font-mono text-base font-semibold text-foreground">
                        {expanded.product.monthlyUnits}
                      </p>
                    </div>
                  </div>

                  {/* Case-Pack Allocation Selector */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-900/[0.08] bg-white p-4">
                    <div>
                      <p className="text-xs font-semibold text-foreground">
                        Allocation Tier ({expanded.product.moq} base)
                      </p>
                      <p className="text-[11.5px] text-ink-secondary">
                        {expanded.product.casePack} ·{" "}
                        {expanded.product.prepTime}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-background p-1">
                      {[1, 2, 4].map((mult) => (
                        <button
                          key={mult}
                          type="button"
                          onClick={() => setQtyMultiplier(mult)}
                          className={cn(
                            "rounded-full px-3 py-1 font-mono text-xs font-semibold transition-colors",
                            qtyMultiplier === mult
                              ? "bg-obsidian text-white"
                              : "text-ink-secondary hover:text-foreground"
                          )}
                        >
                          {mult}x MOQ
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Highlights List */}
                  <ul className="mt-6 space-y-2.5 rounded-2xl border border-slate-900/[0.08] bg-white p-5 text-[13.5px] text-ink-secondary">
                    {expanded.product.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                    <li className="flex flex-wrap gap-3 pt-2 text-xs text-foreground">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1 font-medium">
                        <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                        Direct Brand LOA
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1 font-medium">
                        <PackageCheck className="h-3.5 w-3.5 text-accent" />
                        {expanded.product.bsrRank}
                      </span>
                    </li>
                  </ul>

                  {/* Primary Allocation CTA */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href="/contact"
                      onClick={() => setExpanded(null)}
                      className="group inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-obsidian px-6 text-sm font-semibold text-white shadow-[0_16px_32px_-12px_rgba(14,17,23,0.5)] transition-colors hover:bg-accent"
                    >
                      <span>
                        Request Wholesale Allocation ({qtyMultiplier}x)
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-accent transition-colors group-hover:text-white"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
