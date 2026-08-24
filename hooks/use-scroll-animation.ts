"use client";

import { useRef } from "react";
import { useScroll, useTransform, useReducedMotion, MotionValue } from "framer-motion";

interface ScrollRevealValues {
  ref: React.RefObject<HTMLDivElement | null>;
  scale: MotionValue<number>;
  opacity: MotionValue<number>;
  blur: MotionValue<string>;
}

export function useScrollReveal(): ScrollRevealValues {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "center center"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.8, 1]
  );
  const opacity = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
  const blurPx = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [8, 0]
  );
  const blur = useTransform(blurPx, (v) => `blur(${v}px)`);

  return { ref, scale, opacity, blur };
}
