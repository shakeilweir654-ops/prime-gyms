"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Emblem } from "@/components/brand/Emblem";

const SESSION_KEY = "prime-intro-shown";
const VISIBLE_MS = 2000;
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const logoVariants: Variants = {
  hidden: { opacity: 0, scale: 0.4, rotateY: -180 },
  visible: {
    opacity: 1,
    scale: 1,
    rotateY: 0,
    transition: { duration: 1, ease: EASE_OUT_EXPO },
  },
  exit: {
    opacity: 0,
    scale: 1.25,
    rotateY: 35,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO },
  },
};

const glowVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: [0, 0.5, 0],
    scale: [0.5, 2.2, 2.6],
    transition: { duration: 1.4, ease: "easeOut" },
  },
  exit: { opacity: 0, transition: { duration: 0.4 } },
};

/**
 * Full-screen splash shown once per session: the Prime mark spins in from
 * depth, holds, then dissolves forward into the page. Skipped entirely under
 * prefers-reduced-motion.
 */
export function LoadingIntro() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadyShown = sessionStorage.getItem(SESSION_KEY);

    if (alreadyShown || reduceMotion) return;

    // Defer the sessionStorage write and overflow lock until the
    // animation frame actually fires. In development, React's Strict Mode
    // runs this effect twice (mount -> cleanup -> mount); if the flag were
    // set synchronously here, the throwaway first pass would mark the intro
    // "shown" before the real pass ever got to display it, and the second
    // pass would silently skip. Deferring means the discarded first pass's
    // rAF gets cancelled before it writes anything.
    let timer: number | undefined;

    const raf = window.requestAnimationFrame(() => {
      sessionStorage.setItem(SESSION_KEY, "1");
      document.documentElement.style.overflow = "hidden";
      setShow(true);

      timer = window.setTimeout(() => {
        setShow(false);
        document.documentElement.style.overflow = "";
      }, VISIBLE_MS);
    });

    return () => {
      window.cancelAnimationFrame(raf);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-navy-radial [perspective:1200px]"
        >
          <motion.div
            aria-hidden
            variants={glowVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute h-56 w-56 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(61,111,180,0.6), transparent 70%)",
            }}
          />

          <motion.div
            variants={logoVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative flex flex-col items-center gap-5"
            style={{ transformStyle: "preserve-3d" }}
          >
            <span className="shimmer-sweep inline-block">
              <Emblem size={140} priority />
            </span>
            <span className="font-heading text-3xl font-semibold tracking-[0.35em] text-metal-static sm:text-5xl">
              PRIME<span className="ml-3 font-light">FITNESS</span>
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
