"use client";

import {
  ArrowUpRight,
  Package,
  SlidersHorizontal,
  TrendingUp,
  Globe2,
  MoreVertical,
} from "lucide-react";

const CATEGORY_MIX = [
  { label: "Home & Kitchen", share: "34%", dot: "bg-accent" },
  { label: "Beauty & Care", share: "26%", dot: "bg-white" },
  { label: "Health & OTC", share: "22%", dot: "bg-slate-400" },
  { label: "Grocery & Dry", share: "18%", dot: "bg-slate-600" },
] as const;

const FBA_BARS = [
  { month: "Jan", height: 42, active: false },
  { month: "Feb", height: 56, active: false },
  { month: "Mar", height: 74, active: false },
  { month: "Apr", height: 64, active: false },
  { month: "May", height: 88, active: true },
  { month: "Jun", height: 58, active: false },
  { month: "Jul", height: 68, active: false },
] as const;

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"] as const;

export function HeroTelemetryCards() {
  return (
    <div className="relative z-10 mx-auto grid w-full max-w-[1380px] grid-cols-1 gap-3.5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-4 lg:px-10">
      {/* CARD 1: Wholesale Volume (Dark Obsidian Surface) */}
      <article
        data-hero-card="0"
        className="group relative overflow-hidden rounded-[22px] border border-white/[0.08] bg-obsidian p-5 text-white shadow-[0_24px_50px_-24px_rgba(14,17,23,0.55)] will-change-transform"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/18 blur-2xl"
        />

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-medium text-white/90">
              Wholesale Volume
            </span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-white/15 text-[10px] text-white/55">
              i
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-white/55">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <MoreVertical className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
        </div>

        <div className="relative mt-3.5 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-[26px] font-semibold tracking-tight text-white">
              $48,250
            </span>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-accent/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
              +18.4%
            </span>
          </div>
          <span className="text-[11px] text-white/45">From $40,750</span>
        </div>

        {/* Segmented Wholesale Category Bar */}
        <div className="relative mt-3.5 flex h-7 w-full items-center gap-1 rounded-xl bg-white/[0.06] p-1">
          <div className="h-full w-[34%] rounded-lg bg-accent shadow-[0_0_16px_rgba(255,122,0,0.45)]" />
          <div className="h-full w-[26%] rounded-lg bg-white/90" />
          <div className="h-full w-[22%] rounded-lg bg-slate-400/75" />
          <div className="h-full w-[18%] rounded-lg bg-slate-600/70" />
        </div>

        {/* 2x2 Category Breakdown */}
        <div className="relative mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-white/[0.08] pt-3">
          {CATEGORY_MIX.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between text-[11px]"
            >
              <span className="flex items-center gap-1.5 truncate text-white/65">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${item.dot}`} />
                <span className="truncate">{item.label}</span>
              </span>
              <span className="font-mono font-medium text-white/95">
                {item.share}
              </span>
            </div>
          ))}
        </div>
      </article>

      {/* CARD 2: Buy Box Overview (Crisp Light Surface) */}
      <article
        data-hero-card="1"
        className="group relative overflow-hidden rounded-[22px] border border-slate-900/[0.07] bg-white/92 p-5 shadow-[0_22px_45px_-28px_rgba(14,17,23,0.22)] backdrop-blur-md will-change-transform"
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[13px] font-semibold tracking-tight text-foreground">
              Buy Box Overview
            </p>
            <p className="mt-0.5 text-[11px] text-ink-secondary">
              7-day seller velocity
            </p>
          </div>
          <div className="flex items-center gap-3 text-right">
            <div>
              <p className="flex items-center justify-end gap-1 text-[10px] text-ink-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Buy Box
              </p>
              <p className="font-mono text-[12px] font-semibold text-foreground">
                94.2%
              </p>
            </div>
            <div>
              <p className="flex items-center justify-end gap-1 text-[10px] text-ink-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-obsidian" />
                Net ROI
              </p>
              <p className="font-mono text-[12px] font-semibold text-foreground">
                28.4%
              </p>
            </div>
          </div>
        </div>

        {/* Custom Spline Graph + Floating Obsidian Tooltip */}
        <div className="relative mt-3 h-[110px] w-full">
          {/* Vertical dashed weekday guides */}
          <div className="pointer-events-none absolute inset-x-1 bottom-6 top-1 flex justify-between">
            {WEEKDAYS.map((day, idx) => (
              <div
                key={`${day}-${idx}`}
                className="h-full border-l border-dashed border-slate-900/[0.08]"
              />
            ))}
          </div>

          <svg
            viewBox="0 0 260 88"
            className="relative h-[86px] w-full overflow-visible"
            aria-label="Buy Box weekly performance curve"
          >
            <defs>
              <linearGradient id="buyBoxFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF7A00" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Secondary ROI curve */}
            <path
              d="M6 68 C 32 58, 52 72, 82 54 C 110 38, 130 56, 158 46 C 188 36, 214 52, 254 38"
              fill="none"
              stroke="#0E1117"
              strokeOpacity="0.26"
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
            {/* Primary Buy Box fill */}
            <path
              d="M6 60 C 28 48, 54 64, 84 44 C 112 24, 132 22, 156 34 C 184 48, 218 18, 254 24 L 254 84 L 6 84 Z"
              fill="url(#buyBoxFill)"
            />
            {/* Primary Buy Box line */}
            <path
              d="M6 60 C 28 48, 54 64, 84 44 C 112 24, 132 22, 156 34 C 184 48, 218 18, 254 24"
              fill="none"
              stroke="#FF7A00"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Active Highlight Node (Wednesday) */}
            <circle
              cx="130"
              cy="25"
              r="6"
              fill="#FF7A00"
              fillOpacity="0.22"
            />
            <circle
              cx="130"
              cy="25"
              r="3.2"
              fill="#0E1117"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />
          </svg>

          {/* Floating Tooltip Pill */}
          <div className="pointer-events-none absolute right-3 top-7 rounded-xl bg-obsidian px-2.5 py-1.5 text-[10px] text-white shadow-lg">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="text-white/70">Buy Box</span>
              <span className="font-mono font-semibold">96.1%</span>
            </div>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
              <span className="text-white/70">Margin</span>
              <span className="font-mono font-semibold text-accent">+29%</span>
            </div>
          </div>

          {/* Weekday Labels */}
          <div className="mt-1 flex items-center justify-between px-0.5 text-[10px] font-medium text-ink-subtle">
            {WEEKDAYS.map((day, idx) => (
              <span
                key={`${day}-lbl-${idx}`}
                className={
                  idx === 3
                    ? "flex h-5 w-5 items-center justify-center rounded-full bg-obsidian font-semibold text-white"
                    : "flex h-5 w-5 items-center justify-center"
                }
              >
                {day}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* CARD 3: FBA Shipments Velocity (Crisp Light Surface) */}
      <article
        data-hero-card="2"
        className="group relative overflow-hidden rounded-[22px] border border-slate-900/[0.07] bg-white/92 p-5 shadow-[0_22px_45px_-28px_rgba(14,17,23,0.22)] backdrop-blur-md will-change-transform"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium text-ink-secondary">
              FBA Units Shipped
            </p>
            <div className="mt-0.5 flex items-baseline gap-1.5">
              <span className="font-mono text-[22px] font-semibold tracking-tight text-foreground">
                14,820
              </span>
              <span className="inline-flex items-center text-[10px] font-semibold text-accent-strong">
                <TrendingUp className="mr-0.5 h-3 w-3" aria-hidden="true" />
                Q2
              </span>
            </div>
          </div>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-900/10 bg-surface-muted text-foreground">
            <Package className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>

        {/* Capsule Column Bar Chart */}
        <div className="relative mt-4 flex h-[106px] items-end justify-between gap-2 pt-5">
          {FBA_BARS.map((bar) => (
            <div
              key={bar.month}
              className="relative flex h-full flex-1 flex-col items-center justify-end gap-1.5"
            >
              {bar.active && (
                <span className="absolute -top-4 whitespace-nowrap rounded-full bg-obsidian px-2 py-0.5 font-mono text-[9px] font-semibold text-white shadow-sm">
                  3.1k peak
                </span>
              )}
              <div className="relative flex h-[74px] w-full max-w-[20px] items-end overflow-hidden rounded-full bg-slate-900/[0.06]">
                <div
                  style={{ height: `${bar.height}%` }}
                  className={
                    bar.active
                      ? "w-full rounded-full bg-gradient-to-t from-accent-strong to-accent shadow-[0_6px_14px_-4px_rgba(255,122,0,0.6)]"
                      : "w-full rounded-full bg-gradient-to-t from-obsidian/85 to-obsidian/55"
                  }
                />
              </div>
              <span
                className={
                  bar.active
                    ? "text-[10px] font-semibold text-foreground"
                    : "text-[10px] font-medium text-ink-subtle"
                }
              >
                {bar.month}
              </span>
            </div>
          ))}
        </div>
      </article>

      {/* CARD 4: US FBA Warehouse Network (Dark Obsidian Surface) */}
      <article
        data-hero-card="3"
        className="group relative overflow-hidden rounded-[22px] border border-white/[0.08] bg-obsidian p-5 text-white shadow-[0_24px_50px_-24px_rgba(14,17,23,0.55)] will-change-transform"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-8 h-36 w-36 rounded-full bg-accent/16 blur-2xl"
        />

        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-white/95">
              US FBA Hubs
            </p>
            <p className="mt-0.5 text-[11px] text-white/50">
              48-hr coast-to-coast prep
            </p>
          </div>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-accent">
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>

        {/* Stylized Logistics Network Map SVG */}
        <div className="relative mt-3 h-[116px] w-full overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.03] p-2">
          <svg
            viewBox="0 0 260 105"
            className="h-full w-full"
            aria-label="US Amazon FBA wholesale warehouse hubs in California, Texas, and New Jersey"
          >
            {/* Subtle dot-map continents silhouette */}
            <g fill="rgba(255,255,255,0.16)">
              <path d="M22 30 Q45 14 78 22 Q98 28 92 48 Q74 62 54 68 Q34 62 20 46 Z" />
              <path d="M72 68 Q86 64 96 76 Q92 94 78 96 Q68 88 72 68 Z" />
              <path d="M124 22 Q156 14 196 22 Q226 28 238 46 Q216 62 188 58 Q162 68 140 56 Q120 44 124 22 Z" />
              <path d="M138 58 Q156 56 164 74 Q156 92 142 88 Q132 76 138 58 Z" />
              <path d="M206 72 Q224 68 234 80 Q228 92 212 90 Q202 82 206 72 Z" />
            </g>

            {/* Logistics supply arcs */}
            <path
              d="M44 42 Q84 18 136 36"
              fill="none"
              stroke="#FF7A00"
              strokeWidth="1.4"
              strokeDasharray="3 3"
              strokeOpacity="0.85"
            />
            <path
              d="M72 52 Q132 24 202 42"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.1"
              strokeDasharray="2.5 3"
              strokeOpacity="0.4"
            />

            {/* Hub 1: US West (CA) */}
            <circle cx="44" cy="42" r="9" fill="#FF7A00" fillOpacity="0.22" />
            <circle cx="44" cy="42" r="3.6" fill="#FF7A00" />
            <text
              x="31"
              y="60"
              fill="rgba(255,255,255,0.8)"
              fontSize="8"
              fontFamily="monospace"
            >
              CA-FBA
            </text>

            {/* Hub 2: US Central (TX) */}
            <circle cx="72" cy="52" r="8" fill="#FFFFFF" fillOpacity="0.16" />
            <circle cx="72" cy="52" r="3.2" fill="#FFFFFF" />
            <text
              x="64"
              y="70"
              fill="rgba(255,255,255,0.72)"
              fontSize="8"
              fontFamily="monospace"
            >
              TX
            </text>

            {/* Hub 3: EU / Global Brands */}
            <circle cx="136" cy="36" r="8" fill="#FF7A00" fillOpacity="0.22" />
            <circle cx="136" cy="36" r="3.2" fill="#FF7A00" />
            <text
              x="126"
              y="24"
              fill="rgba(255,255,255,0.75)"
              fontSize="8"
              fontFamily="monospace"
            >
              NJ/EU
            </text>

            {/* Hub 4: APAC Supply */}
            <circle cx="202" cy="42" r="7" fill="#FFFFFF" fillOpacity="0.14" />
            <circle cx="202" cy="42" r="2.8" fill="#FFFFFF" />
          </svg>

          <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-obsidian/90 px-2 py-0.5 font-mono text-[9px] font-medium text-accent border border-white/10">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            <span>4 Active Hubs</span>
            <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
          </div>
        </div>
      </article>
    </div>
  );
}
