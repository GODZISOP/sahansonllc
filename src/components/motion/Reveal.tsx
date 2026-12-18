"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { MOTION_DURATION, MOTION_EASE, MOTION_VIEWPORT } from "@/lib/animation";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration: prefersReducedMotion
          ? MOTION_DURATION.fast
          : MOTION_DURATION.base,
        delay: prefersReducedMotion ? 0 : delay,
        ease: MOTION_EASE.out,
      }}
    >
      {children}
    </motion.div>
  );
}
