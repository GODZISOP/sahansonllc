"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function WholesaleEngineShrinkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const topCircleRef = useRef<SVGGElement>(null);
  const bottomCircleRef = useRef<SVGGElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const nextTitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const topCircle = topCircleRef.current;
    const bottomCircle = bottomCircleRef.current;
    const topBar = topBarRef.current;
    const nextTitle = nextTitleRef.current;
    if (
      !section ||
      !frame ||
      !topCircle ||
      !bottomCircle ||
      !topBar ||
      !nextTitle
    )
      return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop (>= 1024px): Full sticky 3-frame shrink + circle swap + THE FAQS reveal
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });

        // Beat 1 (0% -> 58%): Full-bleed dark-amber canvas shrinks into a crisp framed window on Porcelain
        tl.fromTo(
          frame,
          {
            scale: 1,
            borderRadius: 0,
            y: 0,
          },
          {
            scale: 0.54,
            borderRadius: 28,
            y: -18,
            duration: 0.58,
            ease: "power2.inOut",
          },
          0
        );

        // Smoothly swap the 2 circles on scroll: top circle glides down, bottom circle glides up!
        tl.fromTo(
          topCircle,
          { x: 0, y: 0 },
          { x: -100, y: 210, duration: 0.65, ease: "power2.inOut" },
          0
        );
        tl.fromTo(
          bottomCircle,
          { x: 0, y: 0 },
          { x: 100, y: -210, duration: 0.65, ease: "power2.inOut" },
          0
        );

        // Top telemetry bar fades in around the shrunk window (matching Frame 2)
        tl.fromTo(
          topBar,
          { opacity: 0, y: -12 },
          { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" },
          0.22
        );

        // Beat 2 (58% -> 100%): Shrunk frame lifts & fades while monumental typography rises (Frame 3)
        tl.to(
          frame,
          {
            y: -210,
            scale: 0.44,
            opacity: 0,
            duration: 0.42,
            ease: "power2.in",
          },
          0.58
        );

        tl.to(
          topBar,
          {
            opacity: 0,
            y: -18,
            duration: 0.22,
          },
          0.66
        );

        tl.fromTo(
          nextTitle,
          { y: 120, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.42,
            ease: "power3.out",
          },
          0.54
        );
      });

      // Mobile & Tablet (< 1024px): Keep frame visible & swap the 2 circles smoothly on scroll
      mm.add("(max-width: 1023px)", () => {
        gsap.fromTo(
          frame,
          { scale: 0.95, y: 24 },
          {
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              end: "top 30%",
              scrub: 0.5,
            },
          }
        );

        gsap.fromTo(
          topCircle,
          { x: 0, y: 0 },
          {
            x: -100,
            y: 210,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              end: "bottom 25%",
              scrub: 0.6,
            },
          }
        );

        gsap.fromTo(
          bottomCircle,
          { x: 0, y: 0 },
          {
            x: 100,
            y: -210,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              end: "bottom 25%",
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
      id="wholesale-engine"
      ref={sectionRef}
      aria-label="Shah & Son Wholesale Supply Engine"
      className="relative z-45 w-full bg-[#F6F7F9] lg:h-[235vh]"
    >
      {/* Native CSS Sticky Stage (Zero scroll-hijack) */}
      <div className="relative lg:sticky lg:top-0 flex flex-col lg:flex-row min-h-[82svh] lg:h-[100svh] w-full items-center justify-center overflow-hidden bg-[#F6F7F9] px-4 py-14 sm:py-16 lg:p-0">
        {/* Top Editorial Telemetry Bar (appears as canvas shrinks — Frame 2) */}
        <div
          ref={topBarRef}
          className="pointer-events-none absolute inset-x-0 top-6 z-20 hidden lg:flex items-center justify-between px-8 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-obsidian/70 opacity-0"
        >
          <span>SHAH &amp; SON LLC · ENGINE</span>
          <div className="flex items-center gap-12">
            <span>ACTIVE 500+ WHOLESALE SKUS</span>
            <span>US 50-STATE FBA PREP</span>
          </div>
          <span>AUTHORIZED SUPPLY</span>
        </div>

        {/* Rising Monumental Typography (Frame 3 — hands off into FAQs sheet!) */}
        <div
          ref={nextTitleRef}
          className="pointer-events-none absolute inset-x-0 bottom-[10%] z-10 hidden lg:flex flex-col items-center px-6 text-center opacity-0 will-change-transform"
        >
          <div className="mb-4 flex w-full max-w-[1160px] flex-wrap items-start justify-between gap-6 text-left">
            <p className="max-w-[260px] text-[15px] font-semibold uppercase leading-tight tracking-tight text-obsidian">
              ANSWERS FOR
              <br />
              AMAZON WHOLESALE
              <br />
              PARTNERS:
            </p>
            <p className="max-w-[360px] text-[11px] font-medium uppercase leading-relaxed tracking-[0.04em] text-ink-secondary">
              EVERYTHING YOU NEED TO KNOW ABOUT BRAND LOAS, RESELLER PERMITS,
              KEEPA ROI AUDITS &amp; 48-HOUR US FBA PREP BEFORE YOUR FIRST PO.
            </p>
          </div>

          <p className="select-none text-[clamp(3.8rem,10.5vw,9rem)] font-bold uppercase leading-[0.86] tracking-[-0.045em] text-obsidian">
            THE <span className="text-accent">FAQS</span>
          </p>
        </div>

        {/* Full-Bleed Dark + Signal Amber Liquid Metaball Stage (Shrinks on Scroll!) */}
        <div
          ref={frameRef}
          className="relative z-20 flex h-[430px] sm:h-[520px] w-full max-w-[1100px] lg:h-full lg:max-w-none items-center justify-center overflow-hidden rounded-[26px] sm:rounded-[28px] lg:rounded-none bg-[#080A0E] shadow-[0_32px_90px_-24px_rgba(14,17,23,0.45)] will-change-transform"
        >
          {/* Ambient Signal Amber Fluid Wave Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(85% 65% at 78% 12%, rgba(255,122,0,0.68) 0%, rgba(168,66,0,0.34) 38%, transparent 70%), radial-gradient(80% 60% at 18% 88%, rgba(255,138,30,0.52) 0%, rgba(120,45,0,0.28) 42%, transparent 74%), linear-gradient(135deg, #06080C 0%, #14100C 55%, #07090D 100%)",
            }}
          />

          {/* Fine Concentric Radar Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full border border-white/20" />
            <div className="absolute h-[500px] w-[500px] sm:h-[680px] sm:w-[680px] rounded-full border border-white/12" />
            <div className="absolute h-[680px] w-[680px] sm:h-[920px] sm:w-[920px] rounded-full border border-white/[0.07]" />
          </div>

          {/* 2 Clean Orbiting Signal Amber Circles (swap top <-> bottom on scroll!) */}
          <svg
            viewBox="0 0 520 520"
            aria-label="Shah & Son LLC Amazon Wholesale Supply Engine diagram"
            className="relative z-10 h-[340px] w-[340px] sm:h-[430px] sm:w-[430px] overflow-visible drop-shadow-[0_24px_60px_rgba(255,122,0,0.42)]"
          >
            <defs>
              <linearGradient
                id="amberCircleTop"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor="#FF962E" />
                <stop offset="100%" stopColor="#FF7A00" />
              </linearGradient>
              <linearGradient
                id="amberCircleBottom"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor="#FF861A" />
                <stop offset="100%" stopColor="#E65C00" />
              </linearGradient>
            </defs>

            {/* Circle 1 (starts top-right -> glides to bottom-left on scroll) */}
            <g ref={topCircleRef} className="will-change-transform">
              <circle cx="310" cy="155" r="88" fill="url(#amberCircleTop)" />
              <text
                x="310"
                y="160"
                textAnchor="middle"
                fill="#090B10"
                fontSize="16"
                fontWeight="800"
                letterSpacing="0.06em"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                US SELLERS
              </text>
            </g>

            {/* Circle 2 (starts bottom-left -> glides to top-right on scroll) */}
            <g ref={bottomCircleRef} className="will-change-transform">
              <circle
                cx="210"
                cy="365"
                r="98"
                fill="url(#amberCircleBottom)"
              />
              <text
                x="210"
                y="370"
                textAnchor="middle"
                fill="#090B10"
                fontSize="15"
                fontWeight="800"
                letterSpacing="0.05em"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                SHAH &amp; SON
              </text>
            </g>
          </svg>
        </div>

        {/* Mobile & Tablet (<1024px) THE FAQS Handoff Strip */}
        <div className="mt-10 flex w-full max-w-[680px] flex-col items-center text-center lg:hidden">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
            Answers For Amazon Wholesale Partners
          </p>
          <p className="mt-2 select-none text-[clamp(2.8rem,12vw,4.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.045em] text-obsidian">
            THE <span className="text-accent">FAQS</span>
          </p>
        </div>
      </div>
    </section>
  );
}
