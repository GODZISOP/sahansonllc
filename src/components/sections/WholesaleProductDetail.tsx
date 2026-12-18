"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  PackageCheck,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  WHOLESALE_PRODUCTS,
  type WholesaleProduct,
} from "@/lib/products";
import { cn } from "@/lib/cn";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/animation";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "economics", label: "FBA Economics" },
  { id: "compliance", label: "LOA & Prep" },
] as const;

export function WholesaleProductDetail({
  product,
}: {
  product: WholesaleProduct;
}) {
  const [activeTab, setActiveTab] =
    useState<(typeof TABS)[number]["id"]>("overview");
  const [qtyMultiplier, setQtyMultiplier] = useState(1);

  const related = WHOLESALE_PRODUCTS.filter((p) => p.id !== product.id).slice(
    0,
    3
  );

  return (
    <div className="mx-auto max-w-[1260px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      {/* Back Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.out }}
        className="mb-8 flex items-center justify-between gap-4"
      >
        <Link
          href="/#wholesale-products"
          className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white px-4 py-2 text-xs font-semibold text-foreground shadow-xs transition-colors hover:bg-obsidian hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Wholesale Catalog</span>
        </Link>

        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary">
          ASIN {product.asin}
        </span>
      </motion.div>

      {/* Main 2-Column Animated Product Reveal */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* LEFT: Framed Product Stage with Smooth Scale/Lift Opening */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, ease: MOTION_EASE.editorial }}
          style={{ backgroundColor: product.bgHex }}
          className={cn(
            "relative aspect-square w-full overflow-hidden rounded-[32px] border shadow-[0_28px_65px_-28px_rgba(14,17,23,0.32)] lg:col-span-6",
            product.darkCard ? "border-white/12" : "border-slate-900/[0.08]"
          )}
        >
          <div className="relative z-10 flex items-center justify-between p-6">
            <span
              style={{ color: product.titleColor }}
              className="text-lg font-semibold tracking-tight"
            >
              {product.title}
            </span>
            <span
              className={cn(
                "rounded-full border px-3 py-1 font-mono text-[10.5px] font-semibold uppercase",
                product.badgeBorder,
                product.badgeText
              )}
            >
              {product.badge}
            </span>
          </div>

          <motion.div
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: MOTION_EASE.editorial }}
            className="absolute inset-0"
          >
            <Image
              src={product.image}
              alt={product.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-bottom"
            />
          </motion.div>
        </motion.div>

        {/* RIGHT: Editorial Wholesale Specs, Interactive Tabs & Allocation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.55,
            delay: 0.08,
            ease: MOTION_EASE.editorial,
          }}
          className="flex flex-col lg:col-span-6"
        >
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            <span>{product.category}</span>
          </div>

          <h1 className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground">
            {product.skuName}
          </h1>

          <p className="mt-3 text-[14.5px] leading-relaxed text-ink-secondary">
            {product.description}
          </p>

          {/* Key Wholesale KPI Strip */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-900/[0.08] bg-white p-3.5">
              <p className="text-[11px] text-ink-secondary">Wholesale</p>
              <p className="mt-0.5 font-mono text-base font-semibold text-foreground">
                {product.wholesaleCost}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-900/[0.08] bg-white p-3.5">
              <p className="text-[11px] text-ink-secondary">Buy Box</p>
              <p className="mt-0.5 font-mono text-base font-semibold text-foreground">
                {product.buyBoxPrice}
              </p>
            </div>
            <div className="rounded-2xl border border-accent/30 bg-accent-soft p-3.5">
              <p className="flex items-center gap-1 text-[11px] font-medium text-accent-strong">
                <TrendingUp className="h-3 w-3" aria-hidden="true" />
                Net ROI
              </p>
              <p className="mt-0.5 font-mono text-base font-semibold text-accent-strong">
                {product.netRoi}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-900/[0.08] bg-white p-3.5">
              <p className="text-[11px] text-ink-secondary">Velocity</p>
              <p className="mt-0.5 font-mono text-base font-semibold text-foreground">
                {product.monthlyUnits}
              </p>
            </div>
          </div>

          {/* Interactive Case-Pack Allocation Selector */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-900/[0.08] bg-white p-4">
            <div>
              <p className="text-xs font-semibold text-foreground">
                Allocation Tier ({product.moq} base)
              </p>
              <p className="text-[11.5px] text-ink-secondary">
                {product.casePack} · {product.prepTime}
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

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-obsidian px-6 text-sm font-semibold text-white shadow-[0_16px_32px_-12px_rgba(14,17,23,0.5)] transition-colors hover:bg-accent"
            >
              <span>Request Wholesale Allocation ({qtyMultiplier}x)</span>
              <ArrowUpRight
                className="h-4 w-4 text-accent transition-colors group-hover:text-white"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/#faqs"
              className="inline-flex h-12 items-center justify-center rounded-full border border-slate-900/15 bg-white px-5 text-sm font-semibold text-foreground transition-colors hover:border-obsidian"
            >
              Read FAQs
            </Link>
          </div>

          {/* 3-Tab Wholesale Verification Details */}
          <div className="mt-8 rounded-[22px] border border-slate-900/[0.08] bg-white p-5">
            <div className="flex gap-2 border-b border-slate-900/[0.07] pb-3">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    activeTab === tab.id
                      ? "bg-obsidian text-white"
                      : "text-ink-secondary hover:bg-surface-muted hover:text-foreground"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-4 text-[13.5px] leading-relaxed text-ink-secondary">
              {activeTab === "overview" && (
                <ul className="space-y-2.5">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
              {activeTab === "economics" && (
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-background p-3">
                    <p className="text-ink-secondary">BSR Standing</p>
                    <p className="mt-0.5 font-mono font-semibold text-foreground">
                      {product.bsrRank}
                    </p>
                  </div>
                  <div className="rounded-xl bg-background p-3">
                    <p className="text-ink-secondary">Case Pack Config</p>
                    <p className="mt-0.5 font-mono font-semibold text-foreground">
                      {product.casePack}
                    </p>
                  </div>
                </div>
              )}
              {activeTab === "compliance" && (
                <div className="flex flex-wrap gap-3 text-xs text-foreground">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 font-medium">
                    <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                    Direct Brand LOA &amp; Commercial Invoice
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 font-medium">
                    <PackageCheck className="h-3.5 w-3.5 text-accent" />
                    {product.prepTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 font-medium">
                    <Boxes className="h-3.5 w-3.5 text-accent" />
                    CA · TX · NJ · FL Routing
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* More Wholesale Products Grid */}
      <div className="mt-16 border-t border-slate-900/[0.08] pt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            More Wholesale Bestsellers
          </h2>
          <Link
            href="/#wholesale-products"
            className="text-xs font-semibold text-accent-strong hover:underline"
          >
            View All 6 Categories →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.id}`}
              style={{ backgroundColor: item.bgHex }}
              className="group relative aspect-[1.15/1] overflow-hidden rounded-[24px] border border-slate-900/[0.08] p-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover object-bottom transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="relative z-10">
                <p
                  style={{ color: item.titleColor }}
                  className="text-lg font-semibold tracking-tight"
                >
                  {item.title}
                </p>
                <span
                  className={cn(
                    "mt-1 inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase",
                    item.badgeBorder,
                    item.badgeText
                  )}
                >
                  {item.badge}
                </span>
              </div>
              <span
                aria-hidden="true"
                style={{
                  backgroundColor: item.dotBg,
                  color: item.dotIconColor,
                }}
                className="absolute bottom-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full shadow-md transition-transform group-hover:scale-110"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
