"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin accent-blue progress line fixed to the top of the viewport, tracking
 * scroll position. Sits above the navbar.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-prime-accent-light via-prime-silver to-prime-accent-light"
    />
  );
}
