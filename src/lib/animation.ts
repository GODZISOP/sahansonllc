export const MOTION_EASE = {
  /** Crisp deceleration for UI controls and entrances */
  out: [0.22, 1, 0.36, 1] as const,
  /** Smooth editorial curve for larger section transitions */
  editorial: [0.16, 1, 0.3, 1] as const,
  /** Balanced ease for state swaps and layout shifts */
  inOut: [0.45, 0, 0.55, 1] as const,
};

export const MOTION_DURATION = {
  instant: 0.14,
  fast: 0.22,
  base: 0.45,
  slow: 0.7,
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;
