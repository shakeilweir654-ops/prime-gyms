"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

type AnimatedStatProps = {
  value: string;
  className?: string;
};

const NUMERIC_PATTERN = /^(\D*)([\d,]+)(\D*)$/;

/**
 * Renders a stat label (e.g. "J$40,000", "16") that counts up from 0 to its
 * numeric value once scrolled into view, preserving any non-numeric
 * prefix/suffix (currency signs, commas). Falls back to static text when the
 * label has no parseable number.
 */
export function AnimatedStat({ value, className }: AnimatedStatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const match = value.match(NUMERIC_PATTERN);
  const prefix = match?.[1] ?? "";
  const suffix = match?.[3] ?? "";
  const target = match ? Number(match[2].replace(/,/g, "")) : 0;

  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 28, stiffness: 100 });

  useEffect(() => {
    if (inView && match) motionValue.set(target);
  }, [inView, match, target, motionValue]);

  useEffect(() => {
    if (!match) return;
    return spring.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${Math.round(latest).toLocaleString()}${suffix}`;
      }
    });
  }, [spring, prefix, suffix, match]);

  return (
    <span ref={ref} className={className}>
      {match ? `${prefix}0${suffix}` : value}
    </span>
  );
}
