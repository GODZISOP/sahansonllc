"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  CheckCircle2,
  Layers,
  Play,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroTelemetryCards } from "@/components/sections/HeroTelemetryCards";
import { scrollToSection } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

const FLOATING_PILLARS = [
  {
    id: "brand-direct",
    side: "left",
    position: "left-[3.5%] xl:left-[7.5%] top-[39%] xl:top-[41%]",
    eyebrow: "Sourcing",
    title: "Direct Brand Accounts",
    metric: "180+ Authorized",
    icon: ShieldCheck,
  },
  {
    id: "buy-box",
    side: "left",
    position: "left-[5.5%] xl:left-[10.5%] top-[52%] xl:top-[54%]",
    eyebrow: "Performance",
    title: "Buy Box Velocity",
    metric: "94.2% Avg Share",
    icon: TrendingUp,
  },
  {
    id: "fba-prep",
    side: "right",
    position: "right-[3.5%] xl:right-[7.5%] top-[39%] xl:top-[41%]",
    eyebrow: "Logistics",
    title: "48-Hr US FBA Prep",
    metric: "4 Prep Centers",
    icon: Box,
  },
  {
    id: "map-compliance",
    side: "right",
    position: "right-[5.5%] xl:right-[10.5%] top-[52%] xl:top-[54%]",
    eyebrow: "Protection",
    title: "100% MAP Compliant",
    metric: "Zero Violations",
    icon: CheckCircle2,
  },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stageInnerRef = useRef<HTMLDivElement>(null);
  const handOuterRef = useRef<HTMLDivElement>(null);
  const handTiltRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const stageInner = stageInnerRef.current;
    const handOuter = handOuterRef.current;
    const handTilt = handTiltRef.current;
    if (!section || !stage || !stageInner || !handOuter || !handTilt) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    const ctx = gsap.context(() => {
      // -------------------------------------------------------------
      // 1. MULTI-DIMENSIONAL 3D ENTRANCE (Synced right after Preloader curtain lifts)
      // -------------------------------------------------------------
      const introTl = gsap.timeline({
        delay: 2.15,
        defaults: { ease: "power3.out" },
      });

      introTl
        .from("[data-hero-badge]", {
          y: -26,
          z: -80,
          rotationX: -32,
          opacity: 0,
          duration: 0.7,
        })
        .from(
          "[data-dim='left-top']",
          {
            x: -85,
            z: 95,
            rotationY: 28,
            rotationX: 12,
            opacity: 0,
            filter: "blur(6px)",
            duration: 0.9,
          },
          "-=0.45"
        )
        .from(
          "[data-dim='center-top']",
          {
            y: -52,
            z: -160,
            rotationX: -38,
            scale: 0.86,
            opacity: 0,
            filter: "blur(6px)",
            duration: 0.9,
          },
          "-=0.78"
        )
        .from(
          "[data-dim='right-top']",
          {
            x: 85,
            z: 95,
            rotationY: -28,
            rotationX: 12,
            opacity: 0,
            filter: "blur(6px)",
            duration: 0.9,
          },
          "-=0.78"
        )
        .from(
          "[data-dim='left-bottom']",
          {
            x: -72,
            y: 44,
            z: 60,
            rotationY: 24,
            rotationX: 28,
            opacity: 0,
            filter: "blur(5px)",
            duration: 0.9,
          },
          "-=0.72"
        )
        .from(
          "[data-dim='inline-pill']",
          {
            scale: 0.45,
            z: 140,
            rotationZ: -36,
            rotationX: 40,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.3)",
          },
          "-=0.74"
        )
        .from(
          "[data-dim='right-bottom']",
          {
            x: 72,
            y: 44,
            z: 60,
            rotationY: -24,
            rotationX: 28,
            opacity: 0,
            filter: "blur(5px)",
            duration: 0.9,
          },
          "-=0.78"
        )
        .from(
          "[data-hero-sub]",
          {
            y: 26,
            rotationX: 16,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.55"
        )
        .fromTo(
          "[data-hero-cta]",
          {
            y: 18,
            scale: 0.95,
            opacity: 0,
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            stagger: 0.08,
            duration: 0.6,
            clearProps: "transform",
          },
          "-=0.45"
        );

      // -------------------------------------------------------------
      // 2. RESPONSIVE SCROLL-DRIVEN HAND + MULTI-DIMENSIONAL CHOREOGRAPHY
      // -------------------------------------------------------------
      const mm = gsap.matchMedia();

      // Desktop (>=1024px): Pinned first section scrubbed cleanly 0% -> 100%
      mm.add("(min-width: 1024px)", () => {
        gsap.set(handOuter, {
          y: 165,
          x: 56,
          rotation: 10,
          rotationX: 16,
          rotationY: -10,
          scale: 0.85,
          transformOrigin: "62% 88%",
        });

        gsap.set("[data-hero-card]", {
          y: 38,
          rotationX: 10,
          scale: 0.96,
          opacity: 0.78,
          transformOrigin: "center bottom",
        });

        gsap.set("[data-pillar-left]", {
          x: -72,
          z: -140,
          rotationY: 34,
          rotationX: 12,
          opacity: 0,
          scale: 0.88,
        });

        gsap.set("[data-pillar-right]", {
          x: 72,
          z: -140,
          rotationY: -34,
          rotationX: 12,
          opacity: 0,
          scale: 0.88,
        });

        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });

        // Fade out the initial scroll prompt immediately
        if (scrollCueRef.current) {
          scrollTl.to(
            scrollCueRef.current,
            {
              opacity: 0,
              y: -14,
              duration: 0.16,
              ease: "power2.out",
            },
            0
          );
        }

        // Scroll progress hairline bar
        if (progressBarRef.current) {
          scrollTl.fromTo(
            progressBarRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 1, ease: "none" },
            0
          );
        }

        // THE HAND + AMAZON WHOLESALE CARD RISING INTO COMMANDING FOREGROUND
        scrollTl.to(
          handOuter,
          {
            y: 16,
            x: 0,
            rotation: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            duration: 0.86,
            ease: "power2.out",
          },
          0
        );

        // Multi-dimensional 3D headline depth split as hand ascends
        scrollTl.to(
          "[data-dim='left-top'], [data-dim='left-bottom']",
          {
            x: -20,
            rotationY: 7,
            z: -24,
            duration: 0.9,
            ease: "power1.out",
          },
          0.05
        );

        scrollTl.to(
          "[data-dim='right-top'], [data-dim='right-bottom']",
          {
            x: 20,
            rotationY: -7,
            z: -24,
            duration: 0.9,
            ease: "power1.out",
          },
          0.05
        );

        scrollTl.to(
          "[data-dim='inline-pill']",
          {
            y: -4,
            scale: 1.07,
            duration: 0.9,
            ease: "power1.out",
          },
          0.05
        );

        // 4 Bottom Amazon Wholesale telemetry cards rise & lock in behind wrist
        scrollTl.to(
          "[data-hero-card]",
          {
            y: 0,
            rotationX: 0,
            scale: 1,
            opacity: 1,
            stagger: { each: 0.06, from: "edges" },
            duration: 0.65,
            ease: "power2.out",
          },
          0.12
        );

        // Flanking 3D dimensional Wholesale Service callouts emerge from left & right planes
        scrollTl.to(
          "[data-pillar-left]",
          {
            x: 0,
            z: 0,
            rotationY: 0,
            rotationX: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.12,
            duration: 0.52,
            ease: "power3.out",
          },
          0.26
        );

        scrollTl.to(
          "[data-pillar-right]",
          {
            x: 0,
            z: 0,
            rotationY: 0,
            rotationX: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.12,
            duration: 0.52,
            ease: "power3.out",
          },
          0.26
        );

        // Gentle upward recede on INNER wrapper (never transforming sticky container itself)
        gsap.to(stageInner, {
          y: -36,
          scale: 0.96,
          opacity: 0.65,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "bottom bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // Tablet & Mobile (<1024px): Smooth non-pinned scroll rise
      mm.add("(max-width: 1023px)", () => {
        gsap.fromTo(
          handOuter,
          { y: 64, rotation: 6, scale: 0.92 },
          {
            y: 0,
            rotation: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: handOuter,
              start: "top 92%",
              end: "top 40%",
              scrub: 0.6,
            },
          }
        );

        gsap.from("[data-hero-card]", {
          y: 28,
          opacity: 0,
          stagger: 0.08,
          duration: 0.65,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-hero-card]",
            start: "top 88%",
            once: true,
          },
        });
      });

      // -------------------------------------------------------------
      // 3. SUBTLE TACTILE POINTER 3D TILT (Desktop fine pointers only)
      // -------------------------------------------------------------
      const isFinePointer = window.matchMedia("(pointer: fine)").matches;
      let handlePointerMove: ((e: PointerEvent) => void) | null = null;
      let handlePointerLeave: (() => void) | null = null;

      if (isFinePointer) {
        const xTo = gsap.quickTo(handTilt, "x", {
          duration: 0.55,
          ease: "power3.out",
        });
        const yTo = gsap.quickTo(handTilt, "y", {
          duration: 0.55,
          ease: "power3.out",
        });
        const rotYTo = gsap.quickTo(handTilt, "rotationY", {
          duration: 0.6,
          ease: "power3.out",
        });
        const rotXTo = gsap.quickTo(handTilt, "rotationX", {
          duration: 0.6,
          ease: "power3.out",
        });

        handlePointerMove = (e: PointerEvent) => {
          const rect = stage.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          xTo(nx * 14);
          yTo(ny * 8);
          rotYTo(nx * 6);
          rotXTo(-ny * 5);
        };

        handlePointerLeave = () => {
          xTo(0);
          yTo(0);
          rotYTo(0);
          rotXTo(0);
        };

        stage.addEventListener("pointermove", handlePointerMove);
        stage.addEventListener("pointerleave", handlePointerLeave);
      }

      return () => {
        mm.revert();
        if (handlePointerMove) {
          stage.removeEventListener("pointermove", handlePointerMove);
        }
        if (handlePointerLeave) {
          stage.removeEventListener("pointerleave", handlePointerLeave);
        }
      };
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-10 w-full bg-background lg:h-[225vh]"
    >
      {/* Native CSS Sticky Stage on Desktop / Clean Full Flow on Mobile */}
      <div
        ref={stageRef}
        className="relative lg:sticky lg:top-0 min-h-[100svh] lg:h-[100svh] w-full overflow-hidden bg-background"
      >
        <div
          ref={stageInnerRef}
          className="relative flex min-h-[100svh] lg:h-full w-full flex-col justify-between will-change-transform"
        >
        {/* Subtle Editorial Perimeter Blooms (Carbon & Signal Amber — distinct from brown reference) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -left-32 top-[22%] h-[420px] w-[420px] rounded-full bg-slate-900/[0.045] blur-[110px]" />
          <div className="absolute -right-28 top-[16%] h-[460px] w-[460px] rounded-full bg-accent/[0.11] blur-[125px]" />
          <div className="absolute bottom-[10%] left-[12%] h-[340px] w-[340px] rounded-full bg-accent/[0.07] blur-[110px]" />

          {/* Architectural Dot-Matrix Bands (left & right behind centerpiece) */}
          <div
            className="hero-dot-matrix absolute inset-x-0 top-[44%] h-[30%] opacity-55"
            style={{
              maskImage:
                "radial-gradient(ellipse 88% 72% at 50% 50%, black 42%, transparent 96%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 88% 72% at 50% 50%, black 42%, transparent 96%)",
            }}
          />
          <div
            className="hero-dot-matrix-amber absolute inset-x-0 top-[48%] h-[24%] opacity-45"
            style={{
              maskImage:
                "radial-gradient(ellipse 55% 65% at 50% 52%, black 25%, transparent 82%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 55% 65% at 50% 52%, black 25%, transparent 82%)",
            }}
          />
        </div>

        {/* 1. Floating Pill Header */}
        <Navbar />

        {/* 2. Centered Multi-Dimensional Hero Typography & Dual CTAs */}
        <div className="perspective-stage relative z-20 mx-auto mt-2 sm:mt-3 lg:mt-0 flex w-full max-w-[920px] flex-col items-center px-4 text-center">
          {/* Verified Social Proof Pill */}
          <div
            data-hero-badge
            className="inline-flex items-center gap-2.5 rounded-full border border-slate-900/[0.08] bg-white/88 py-1 pl-1.5 pr-3.5 shadow-[0_8px_22px_-12px_rgba(14,17,23,0.16)] backdrop-blur-md"
          >
            <div className="flex -space-x-1.5" aria-hidden="true">
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white bg-obsidian text-[9px] font-bold text-white">
                SA
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white bg-accent text-[9px] font-bold text-white">
                AM
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white bg-slate-700 text-[9px] font-bold text-white">
                US
              </span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-foreground">
              500+
            </span>
            <span className="text-[11px] font-medium text-ink-secondary">
              Active Amazon Wholesale SKUs
            </span>
          </div>

          {/* Monumental Two-Line Multi-Dimensional Headline */}
          <h1 className="preserve-3d mt-3 text-[clamp(2rem,4.9vw,4.15rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-foreground">
            <span className="preserve-3d flex flex-wrap items-center justify-center gap-x-[0.26em]">
              <span
                data-dim="left-top"
                className="inline-block will-change-transform"
              >
                Scale
              </span>
              <span
                data-dim="center-top"
                className="inline-block will-change-transform"
              >
                Smarter
              </span>
              <span
                data-dim="right-top"
                className="inline-block text-ink-subtle will-change-transform"
              >
                With
              </span>
            </span>

            <span className="preserve-3d mt-1 flex flex-wrap items-center justify-center gap-x-[0.26em]">
              <span
                data-dim="left-bottom"
                className="inline-block will-change-transform"
              >
                Amazon
              </span>

              {/* Signature Inline Toggle/Arrow Pill Badge (re-themed Obsidian + Signal Amber) */}
              <span
                data-dim="inline-pill"
                aria-hidden="true"
                className="inline-flex h-[0.76em] w-[1.42em] translate-y-[0.04em] items-center justify-end rounded-full border border-slate-900/[0.08] bg-white p-[0.08em] shadow-[inset_0_2px_6px_rgba(14,17,23,0.06),0_10px_24px_-10px_rgba(255,122,0,0.45)] will-change-transform"
              >
                <span className="flex h-full aspect-square items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-strong text-white shadow-sm">
                  <ArrowUpRight className="h-[0.42em] w-[0.42em] stroke-[2.5]" />
                </span>
              </span>

              <span
                data-dim="right-bottom"
                className="inline-block bg-gradient-to-r from-ink-secondary via-slate-500 to-accent bg-clip-text text-transparent will-change-transform"
              >
                Wholesale
              </span>
            </span>
          </h1>

          {/* Concise Non-Generic Amazon Wholesale Subhead */}
          <p
            data-hero-sub
            className="mt-2.5 max-w-[490px] text-[13.5px] sm:text-[15px] font-normal leading-relaxed text-ink-secondary"
          >
            Direct brand authorizations, high-velocity FBA fulfillment, and
            data-backed Buy Box growth for US Amazon wholesale partners.
          </p>

          {/* Dual Pill CTA Row */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              data-hero-cta="primary"
              href="#wholesale-products"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("wholesale-products");
              }}
              className="group inline-flex h-10 sm:h-11 items-center gap-2 rounded-full bg-obsidian px-5 sm:px-6 text-[13px] sm:text-[13.5px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(14,17,23,0.55)] transition-[background-color,box-shadow,color] duration-200 hover:bg-accent hover:shadow-[0_14px_32px_-10px_rgba(255,122,0,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Start Wholesale Account</span>
              <ArrowRight
                className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </Link>

            <Link
              data-hero-cta="secondary"
              href="#wholesale-products"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("wholesale-products");
              }}
              className="group inline-flex h-10 sm:h-11 items-center gap-2 rounded-full border border-slate-900/14 bg-white/90 px-5 sm:px-6 text-[13px] sm:text-[13.5px] font-semibold text-foreground shadow-xs backdrop-blur-sm transition-[background-color,border-color] duration-200 hover:border-obsidian/35 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
                <Play className="h-2.5 w-2.5 fill-current ml-0.5" aria-hidden="true" />
              </span>
              <span>Inspect Wholesale SKUs</span>
            </Link>
          </div>
        </div>

        {/* 3. Flanking Multi-Dimensional Wholesale Callout Chips (Desktop xl/lg Scroll Reveal) */}
        <div
          aria-hidden="true"
          className="perspective-stage pointer-events-none absolute inset-0 z-20 hidden lg:block"
        >
          {FLOATING_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                data-pillar-left={pillar.side === "left" ? "true" : undefined}
                data-pillar-right={pillar.side === "right" ? "true" : undefined}
                className={`absolute ${pillar.position} flex items-center gap-3 rounded-2xl border border-slate-900/[0.08] bg-white/88 px-3.5 py-2.5 shadow-[0_16px_36px_-18px_rgba(14,17,23,0.2)] backdrop-blur-md will-change-transform`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-obsidian text-accent">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="text-left">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                    {pillar.eyebrow}
                  </p>
                  <p className="text-[12.5px] font-semibold text-foreground leading-tight">
                    {pillar.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[10.5px] font-medium text-accent-strong">
                    {pillar.metric}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4. FOREGROUND HERO CENTERPIECE: Hand Holding "AMAZON WHOLESALE SERVICE" Card */}
        <div className="perspective-stage pointer-events-none relative lg:absolute lg:inset-x-0 lg:bottom-0 z-30 mt-6 lg:mt-0 flex justify-center">
          <div
            ref={handOuterRef}
            className="relative flex justify-center will-change-transform"
          >
            {/* Inner wrapper handles subtle cursor 3D tilt independently of GSAP scroll transform */}
            <div
              ref={handTiltRef}
              className="relative translate-x-[5.5%] will-change-transform"
            >
              <Image
                src="/images/amazon-wholesale-hand.png"
                alt="Hand holding the Shah & Son LLC Amazon Wholesale Service obsidian and amber partner card"
                width={1024}
                height={1536}
                priority
                sizes="(max-width: 640px) 260px, (max-width: 1024px) 340px, 410px"
                className="hand-elevation-shadow h-[290px] sm:h-[380px] lg:h-[43vh] lg:min-h-[330px] lg:max-h-[420px] w-auto select-none object-contain"
              />
            </div>
          </div>
        </div>

        {/* 5. Bottom 4 Amazon Wholesale Bento Telemetry Cards (z-10 behind the rising wrist) */}
        <div className="perspective-stage relative z-10 -mt-10 pb-5 sm:-mt-12 sm:pb-6 lg:mt-0 lg:pb-6">
          <HeroTelemetryCards />
        </div>

        {/* Minimal Scroll-to-Reveal Cue + Thin Progress Rail (Desktop Only) */}
        <div
          ref={scrollCueRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-obsidian/90 px-3 py-1 text-[10.5px] font-medium text-white shadow-lg backdrop-blur-md lg:flex"
        >
          <Layers className="h-3 w-3 text-accent" />
          <span>Scroll to animate card &amp; dimensions</span>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-40 hidden h-[2.5px] bg-slate-900/[0.06] lg:block"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-obsidian via-accent to-accent-strong"
          />
        </div>
        </div>
      </div>
    </section>
  );
}
