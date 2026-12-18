"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Layers,
  PackageCheck,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { scrollToSection } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

interface VideoSlide {
  id: string;
  brandTitle: string;
  metric: string;
  caption: string;
  videoUrl: string;
  posterUrl: string;
  accentTone: string;
}

const VIDEO_SLIDES: VideoSlide[] = [
  {
    id: "california-west",
    brandTitle: "California · West Coast",
    metric: "LA & Long Beach FBA",
    caption:
      "Direct port-to-warehouse intake & rapid West Coast Amazon FBA check-in",
    videoUrl: "https://assets.mixkit.co/videos/39462/39462-720.mp4",
    posterUrl: "https://assets.mixkit.co/videos/39462/39462-thumb-720-0.jpg",
    accentTone: "from-slate-900/75 via-slate-900/20 to-black/75",
  },
  {
    id: "texas-central",
    brandTitle: "Texas · Central Hub",
    metric: "Dallas & Houston LTL",
    caption:
      "Central US cross-docking, pallet prep & 2-day national freight routing",
    videoUrl: "https://assets.mixkit.co/videos/30979/30979-720.mp4",
    posterUrl: "https://assets.mixkit.co/videos/30979/30979-thumb-720-0.jpg",
    accentTone: "from-zinc-900/70 via-zinc-900/20 to-black/75",
  },
  {
    id: "new-jersey-east",
    brandTitle: "New Jersey · East Coast",
    metric: "Tri-State · 28.4% ROI",
    caption:
      "High-velocity East Coast wholesale distribution & brand-direct supply",
    videoUrl: "https://assets.mixkit.co/videos/47005/47005-720.mp4",
    posterUrl: "https://assets.mixkit.co/videos/47005/47005-thumb-720-0.jpg",
    accentTone: "from-[#1A120B]/70 via-accent/15 to-[#0E1117]/80",
  },
  {
    id: "florida-southeast",
    brandTitle: "Florida · Southeast",
    metric: "Miami & Orlando Hubs",
    caption:
      "Southeast authorized warehouse receiving & regional Prime replenishment",
    videoUrl: "https://assets.mixkit.co/videos/4705/4705-720.mp4",
    posterUrl: "https://assets.mixkit.co/videos/4705/4705-thumb-720-0.jpg",
    accentTone: "from-slate-900/75 via-slate-900/20 to-black/75",
  },
  {
    id: "illinois-midwest",
    brandTitle: "Illinois · Midwest Grid",
    metric: "Chicago National FBA",
    caption:
      "Midwest distribution corridors keeping winning Amazon SKUs in stock",
    videoUrl: "https://assets.mixkit.co/videos/42137/42137-720.mp4",
    posterUrl: "https://assets.mixkit.co/videos/42137/42137-thumb-720-0.jpg",
    accentTone: "from-zinc-900/75 via-accent/10 to-black/80",
  },
  {
    id: "georgia-atlanta",
    brandTitle: "Georgia · Atlanta Hub",
    metric: "South-Central Freight",
    caption:
      "Fast-lane Southeast pallet consolidation & authorized distributor intake",
    videoUrl: "https://assets.mixkit.co/videos/23852/23852-720.mp4",
    posterUrl: "https://assets.mixkit.co/videos/23852/23852-thumb-720-0.jpg",
    accentTone: "from-slate-900/75 via-slate-900/20 to-black/75",
  },
  {
    id: "washington-pnw",
    brandTitle: "Washington · Pacific NW",
    metric: "Seattle · All 50 States",
    caption:
      "Northwest brand partnerships & coast-to-coast Amazon Prime coverage",
    videoUrl: "https://assets.mixkit.co/videos/49137/49137-720.mp4",
    posterUrl: "https://assets.mixkit.co/videos/49137/49137-thumb-720-0.jpg",
    accentTone: "from-[#141821]/75 via-accent/12 to-black/80",
  },
];

const FLOATING_BADGES = [
  {
    id: "badge-tl",
    pos: "left-[8%] xl:left-[12%] top-[10%]",
    bg: "bg-obsidian text-accent",
    icon: Layers,
    yShift: -24,
  },
  {
    id: "badge-tr",
    pos: "right-[8%] xl:right-[12%] top-[12%]",
    bg: "bg-accent text-white",
    icon: Sparkles,
    yShift: -30,
  },
  {
    id: "badge-ml",
    pos: "left-[5%] xl:left-[7%] top-[36%]",
    bg: "bg-obsidian text-white",
    icon: Truck,
    yShift: 20,
  },
  {
    id: "badge-mr",
    pos: "right-[6%] xl:right-[8%] top-[38%]",
    bg: "bg-slate-800 text-accent",
    icon: BarChart3,
    yShift: 22,
  },
  {
    id: "badge-bl",
    pos: "left-[19.5%] bottom-[38%]",
    bg: "bg-accent text-white",
    icon: PackageCheck,
    yShift: -16,
  },
  {
    id: "badge-br",
    pos: "right-[19.5%] bottom-[36%]",
    bg: "bg-obsidian text-accent",
    icon: ShieldCheck,
    yShift: -18,
  },
] as const;

const HEADLINE_LINE_1 = ["OPERATING", "ACROSS", "ALL"] as const;
const HEADLINE_LINE_2 = ["50", "UNITED", "STATES"] as const;

const AUTO_ADVANCE_MS = 3000;
const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

function wrapIndex(idx: number, total: number) {
  return ((idx % total) + total) % total;
}

function PhoneScreenContent({
  slide,
  direction,
  isCenter,
  compact = false,
}: {
  slide: VideoSlide;
  direction: number;
  isCenter: boolean;
  compact?: boolean;
}) {
  return (
    <AnimatePresence initial={false} custom={direction}>
      <motion.div
        key={slide.id}
        custom={direction}
        initial={{ x: direction >= 0 ? "100%" : "-100%" }}
        animate={{ x: "0%" }}
        exit={{ x: direction >= 0 ? "-100%" : "100%" }}
        transition={{ duration: 0.72, ease: SLIDE_EASE }}
        className="absolute inset-0 h-full w-full bg-obsidian"
      >
        {/* Instant 720p poster backdrop so screens never flash blank while video buffers */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slide.posterUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <video
          src={slide.videoUrl}
          poster={slide.posterUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label={`${slide.brandTitle} — ${slide.caption}`}
          className="relative h-full w-full object-cover"
        />

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${slide.accentTone}`}
        />

        <div
          className={cn(
            "pointer-events-none absolute inset-x-3 bottom-3.5 top-12 flex flex-col justify-between rounded-[20px] border border-white/28",
            compact ? "p-3" : "p-3.5"
          )}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-semibold tracking-tight text-white drop-shadow-xs">
                {slide.brandTitle}
              </span>
              <span
                className={cn(
                  "flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[8.5px] font-bold uppercase",
                  isCenter
                    ? "bg-accent text-white"
                    : "bg-white/20 text-white/95 backdrop-blur-xs"
                )}
              >
                {isCenter ? "Live" : "US Hub"}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[10px] font-medium text-white/80">
              {slide.metric}
            </p>
          </div>

          <p className="rounded-xl border border-white/10 bg-obsidian/62 px-3 py-2 text-[11px] leading-snug text-white/92 backdrop-blur-md">
            {slide.caption}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export function WholesaleVideoPhoneSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(2);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const total = VIDEO_SLIDES.length;

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goTo = useCallback(
    (targetIdx: number) => {
      setDirection(targetIdx >= activeIndex ? 1 : -1);
      setActiveIndex(wrapIndex(targetIdx, total));
    },
    [activeIndex, total]
  );

  // Exact 3-second automatic synchronized slide across all 3 phones
  useEffect(() => {
    if (isPaused) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  // Scroll-linked headline reveal & upward depth recede into Section 5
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
        "[data-vp-word]",
        { opacity: 0.16, y: 24 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            end: "top 24%",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        "[data-vp-reveal]",
        { opacity: 0.15, y: 32 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            end: "top 24%",
            scrub: 0.55,
          },
        }
      );

      const badges = gsap.utils.toArray<HTMLElement>("[data-vp-badge]", section);
      badges.forEach((badge, idx) => {
        const yShift = FLOATING_BADGES[idx]?.yShift ?? 18;
        gsap.fromTo(
          badge,
          { y: -yShift },
          {
            y: yShift,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      gsap.to(inner, {
        y: -48,
        scale: 0.95,
        opacity: 0.5,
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

  const leftOuterSlide = VIDEO_SLIDES[wrapIndex(activeIndex - 2, total)];
  const leftPhoneSlide = VIDEO_SLIDES[wrapIndex(activeIndex - 1, total)];
  const centerPhoneSlide = VIDEO_SLIDES[activeIndex];
  const rightPhoneSlide = VIDEO_SLIDES[wrapIndex(activeIndex + 1, total)];
  const rightOuterSlide = VIDEO_SLIDES[wrapIndex(activeIndex + 2, total)];

  return (
    <section
      id="workflow-reels"
      ref={sectionRef}
      aria-label="Nationwide USA Amazon Wholesale Operations"
      className="relative z-40 -mt-10 w-full overflow-hidden rounded-t-[30px] sm:rounded-t-[44px] bg-background text-foreground shadow-[0_-32px_80px_-18px_rgba(0,0,0,0.42)]"
    >
      <div
        ref={innerRef}
        className="relative w-full pt-16 sm:pt-20 lg:pt-20 will-change-transform"
      >
        {/* Subtle Architectural Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-white/85 blur-[90px]" />
          <div className="absolute bottom-[-80px] left-1/2 h-[300px] w-[620px] -translate-x-1/2 rounded-full bg-accent/[0.09] blur-[110px]" />
        </div>

        {/* 6 Floating Parallax Amazon Wholesale Icon Tiles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-25 hidden lg:block"
        >
          {FLOATING_BADGES.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.id}
                data-vp-badge
                className={`absolute ${badge.pos} flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-900/[0.06] bg-white p-1.5 shadow-[0_16px_32px_-12px_rgba(14,17,23,0.16)] will-change-transform`}
              >
                <span
                  className={`flex h-full w-full items-center justify-center rounded-xl ${badge.bg}`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
              </div>
            );
          })}
        </div>

        {/* Centered Nationwide USA Headline & Controls */}
        <div className="relative z-20 mx-auto flex max-w-[760px] flex-col items-center px-4 sm:px-6 text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
            Nationwide USA Operations
          </p>

          <h2 className="mt-3 text-[clamp(2rem,4.1vw,3.6rem)] font-semibold uppercase leading-[1.03] tracking-[-0.035em] text-foreground">
            <span className="flex flex-wrap items-center justify-center gap-x-[0.26em]">
              {HEADLINE_LINE_1.map((word) => (
                <span
                  key={word}
                  data-vp-word
                  className="inline-block will-change-[opacity,transform]"
                >
                  {word}
                </span>
              ))}
            </span>
            <span className="mt-0.5 flex flex-wrap items-center justify-center gap-x-[0.26em]">
              {HEADLINE_LINE_2.map((word) => (
                <span
                  key={word}
                  data-vp-word
                  className={cn(
                    "inline-block will-change-[opacity,transform]",
                    word === "STATES" && "text-accent"
                  )}
                >
                  {word}
                </span>
              ))}
            </span>
          </h2>

          <p
            data-vp-reveal
            className="mt-3.5 max-w-[500px] text-[13.5px] sm:text-[14.5px] leading-relaxed text-ink-secondary will-change-transform"
          >
            From West Coast ports to East Coast Amazon fulfillment centers, SA
            Hanson LLC powers active wholesale distribution and Prime
            replenishment across the entire USA.
          </p>

          {/* CTA + Live 3s Auto-Cycling Controls */}
          <div
            data-vp-reveal
            className="mt-5 flex flex-wrap items-center justify-center gap-3 will-change-transform"
          >
            <Link
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("services");
              }}
              className="group inline-flex h-10 items-center gap-2.5 rounded-xl bg-obsidian pl-4 pr-2 text-[13px] font-semibold text-white shadow-[0_14px_28px_-12px_rgba(14,17,23,0.5)] transition-colors hover:bg-accent"
            >
              <span>Explore US Network</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white text-obsidian transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-900/[0.08] bg-white/90 px-2.5 py-1.5 text-[11.5px] font-medium text-foreground shadow-xs backdrop-blur-sm">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous US wholesale hub"
                className="flex h-6 w-6 items-center justify-center rounded-lg text-ink-secondary transition-colors hover:bg-slate-900/[0.06] hover:text-foreground"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>

              <span className="flex items-center gap-1.5 px-1">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                <span className="font-mono text-[11px] font-semibold">
                  0{activeIndex + 1}/0{total}
                </span>
                <span className="hidden sm:inline text-ink-secondary">
                  {centerPhoneSlide.brandTitle}
                </span>
              </span>

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={
                  isPaused ? "Resume auto showcase" : "Pause auto showcase"
                }
                className="flex h-6 w-6 items-center justify-center rounded-lg text-ink-secondary transition-colors hover:bg-slate-900/[0.06] hover:text-foreground"
              >
                {isPaused ? (
                  <Play className="h-3 w-3 fill-current" />
                ) : (
                  <Pause className="h-3 w-3 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next US wholesale hub"
                className="flex h-6 w-6 items-center justify-center rounded-lg text-ink-secondary transition-colors hover:bg-slate-900/[0.06] hover:text-foreground"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* DESKTOP TRIPLE-PHONE AUTO-CAROUSEL (3 Precision iPhones + 2 Wings)*/}
        {/* ================================================================ */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative z-20 mt-10 hidden lg:flex h-[435px] w-full items-end justify-center gap-5 overflow-hidden px-6"
        >
          {/* Left & Right Porcelain Edge Fade Curtains */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-35 w-32 bg-gradient-to-r from-background via-background/85 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-35 w-32 bg-gradient-to-l from-background via-background/85 to-transparent"
          />

          {/* Outer Left Preview Card (-2) */}
          <div
            onClick={() => goTo(activeIndex - 2)}
            className="relative hidden xl:block h-[320px] w-[210px] shrink-0 cursor-pointer overflow-hidden rounded-t-[30px] bg-obsidian opacity-65 shadow-lg transition-opacity hover:opacity-85"
          >
            <PhoneScreenContent
              slide={leftOuterSlide}
              direction={direction}
              isCenter={false}
              compact
            />
          </div>

          {/* LEFT IPHONE (-1) */}
          <div
            onClick={goPrev}
            className="relative h-[380px] w-[256px] shrink-0 cursor-pointer overflow-hidden rounded-t-[42px] border-[8px] border-b-0 border-[#0E1117] bg-obsidian shadow-[0_0_0_1.5px_rgba(148,163,184,0.35),0_22px_50px_-14px_rgba(14,17,23,0.5)] transition-transform duration-300 hover:-translate-y-1"
          >
            <PhoneScreenContent
              slide={leftPhoneSlide}
              direction={direction}
              isCenter={false}
              compact
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-2.5 z-20 flex h-[20px] w-[76px] -translate-x-1/2 items-center justify-end rounded-full bg-[#0A0C10] px-2 shadow-inner"
            >
              <span className="h-2 w-2 rounded-full bg-[#1C2331] ring-1 ring-white/10" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-white/15 to-transparent"
            />
          </div>

          {/* CENTER HERO IPHONE (0) */}
          <div className="relative z-25 h-[420px] w-[274px] shrink-0 overflow-hidden rounded-t-[46px] border-[8px] border-b-0 border-[#0E1117] bg-obsidian shadow-[0_0_0_2px_rgba(255,122,0,0.28),0_28px_68px_-14px_rgba(14,17,23,0.68)]">
            <PhoneScreenContent
              slide={centerPhoneSlide}
              direction={direction}
              isCenter={true}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-3 z-20 flex h-[22px] w-[84px] -translate-x-1/2 items-center justify-end rounded-full bg-[#0A0C10] px-2 shadow-inner"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#1C2331] ring-1 ring-white/10" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-white/16 to-transparent"
            />
          </div>

          {/* RIGHT IPHONE (+1) */}
          <div
            onClick={goNext}
            className="relative h-[380px] w-[256px] shrink-0 cursor-pointer overflow-hidden rounded-t-[42px] border-[8px] border-b-0 border-[#0E1117] bg-obsidian shadow-[0_0_0_1.5px_rgba(148,163,184,0.35),0_22px_50px_-14px_rgba(14,17,23,0.5)] transition-transform duration-300 hover:-translate-y-1"
          >
            <PhoneScreenContent
              slide={rightPhoneSlide}
              direction={direction}
              isCenter={false}
              compact
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-2.5 z-20 flex h-[20px] w-[76px] -translate-x-1/2 items-center justify-end rounded-full bg-[#0A0C10] px-2 shadow-inner"
            >
              <span className="h-2 w-2 rounded-full bg-[#1C2331] ring-1 ring-white/10" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-white/15 to-transparent"
            />
          </div>

          {/* Outer Right Preview Card (+2) */}
          <div
            onClick={() => goTo(activeIndex + 2)}
            className="relative hidden xl:block h-[320px] w-[210px] shrink-0 cursor-pointer overflow-hidden rounded-t-[30px] bg-obsidian opacity-65 shadow-lg transition-opacity hover:opacity-85"
          >
            <PhoneScreenContent
              slide={rightOuterSlide}
              direction={direction}
              isCenter={false}
              compact
            />
          </div>
        </div>

        {/* ================================================================ */}
        {/* MOBILE & TABLET AUTO-CHANGING PHONE (<1024px)                    */}
        {/* ================================================================ */}
        <div className="relative mt-8 flex flex-col items-center px-4 pb-16 sm:px-6 lg:hidden">
          <div className="relative w-full max-w-[275px] sm:max-w-[295px]">
            <div className="relative h-[400px] sm:h-[425px] w-full overflow-hidden rounded-[40px] border-[8px] border-[#0E1117] bg-obsidian shadow-[0_24px_60px_-20px_rgba(14,17,23,0.5)]">
              <PhoneScreenContent
                slide={centerPhoneSlide}
                direction={direction}
                isCenter={true}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-3 z-20 flex h-5 w-20 -translate-x-1/2 items-center justify-end rounded-full bg-[#0A0C10] px-2"
              >
                <span className="h-2 w-2 rounded-full bg-[#1C2331]" />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5">
              {VIDEO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Play ${s.brandTitle}`}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    idx === activeIndex ? "w-6 bg-accent" : "w-2 bg-slate-900/20"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
