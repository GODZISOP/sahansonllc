"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const WHOLESALE_WORDS = [
  "Shah & Son",
  "Amazon",
  "Wholesale",
  "Brand Direct",
  "FBA Prep",
  "Buy Box",
  "All 50 States",
] as const;

const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;

export function WholesalePreloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [wordIndex, setWordIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (prefersReducedMotion) {
      queueMicrotask(() => setVisible(false));
      return;
    }

    const updateSize = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };
    updateSize();
    window.addEventListener("resize", updateSize);

    return () => window.removeEventListener("resize", updateSize);
  }, [prefersReducedMotion]);

  // Rapid typography word cycle (holds first word slightly longer, then crisp cadence)
  useEffect(() => {
    if (!visible || prefersReducedMotion) return;

    if (wordIndex >= WHOLESALE_WORDS.length - 1) {
      const doneTimer = window.setTimeout(() => {
        setVisible(false);
      }, 420);
      return () => window.clearTimeout(doneTimer);
    }

    const stepDelay = wordIndex === 0 ? 680 : 190;
    const timer = window.setTimeout(() => {
      setWordIndex((prev) => prev + 1);
    }, stepDelay);

    return () => window.clearTimeout(timer);
  }, [wordIndex, visible, prefersReducedMotion]);

  // Prevent scroll jitter during the brief ~2.2s preloader reveal
  useEffect(() => {
    if (!visible || prefersReducedMotion) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, prefersReducedMotion]);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 280} 0 ${dimension.height} L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height} L0 0`;

  const isAccentWord =
    wordIndex === WHOLESALE_WORDS.length - 1 ||
    WHOLESALE_WORDS[wordIndex] === "Wholesale";

  return (
    <AnimatePresence mode="wait">
      {visible && !prefersReducedMotion && (
        <motion.div
          key="wholesale-preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100vh",
            transition: { duration: 0.85, ease: CURTAIN_EASE, delay: 0.12 },
          }}
          aria-live="polite"
          aria-label="Loading Shah & Son LLC Amazon Wholesale"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0E1117] text-white"
        >
          {/* Subtle Top Brand Micro-Label */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute top-7 z-20 font-mono text-[10.5px] uppercase tracking-[0.26em] text-white/70"
          >
            Shah &amp; Son LLC · US Amazon Wholesale
          </motion.span>

          {/* Cycling Monumental Amazon Wholesale Word + Glowing Signal Amber Dot */}
          <motion.p
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14, transition: { duration: 0.28 } }}
            className="relative z-20 flex items-center gap-3.5 px-6 text-center text-[clamp(2rem,5.2vw,3.8rem)] font-semibold tracking-[-0.035em]"
          >
            <span className="h-3 w-3 shrink-0 rounded-full bg-[#FF7A00] shadow-[0_0_18px_4px_rgba(255,122,0,0.65)]" />
            <span className={isAccentWord ? "text-[#FF7A00]" : "text-white"}>
              {WHOLESALE_WORDS[wordIndex]}
            </span>
          </motion.p>

          {/* Progress Counter Bottom */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.45 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute bottom-8 z-20 font-mono text-[11px] tracking-[0.18em] text-white/60"
          >
            0{wordIndex + 1} / 0{WHOLESALE_WORDS.length}
          </motion.span>

          {/* Signature Curved SVG Bottom Arch Curtain (Dennis Snellenberg / Skiper #08 style) */}
          {dimension.width > 0 && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-0 h-[calc(100%+300px)] w-full"
            >
              <motion.path
                fill="#0E1117"
                initial={{ d: initialPath }}
                exit={{
                  d: targetPath,
                  transition: {
                    duration: 0.78,
                    ease: CURTAIN_EASE,
                    delay: 0.16,
                  },
                }}
              />
            </svg>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
