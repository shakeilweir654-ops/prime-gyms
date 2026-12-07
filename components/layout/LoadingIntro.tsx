"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Emblem } from "@/components/brand/Emblem";
import { site } from "@/content/site";

const SESSION_KEY = "prime-intro-shown";
const VISIBLE_MS = 1450;
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const overlayVariants: Variants = {
  visible: { opacity: 1 },
  exit: { opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } },
};

const glowVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: [0, 0.55, 0.22],
    scale: [0.6, 1.5, 1.3],
    transition: { duration: 0.9, ease: "easeOut", delay: 0.05 },
  },
  exit: {
    opacity: [0.22, 0.6, 0],
    scale: [1.3, 2.3, 2.8],
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const emblemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.88, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.1 },
  },
  exit: { opacity: 0, scale: 1.04, transition: { duration: 0.4, ease: EASE_OUT_EXPO } },
};

const sweepVariants: Variants = {
  hidden: { x: "-130%" },
  visible: { x: "160%", transition: { duration: 0.9, ease: [0.4, 0, 0.2, 1], delay: 0.15 } },
  exit: { x: "160%" },
};

const wordmarkVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT_EXPO, delay: 0.5 },
  },
  exit: { opacity: 0, y: -6, transition: { duration: 0.35, ease: EASE_OUT_EXPO } },
};

const sloganVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT_EXPO, delay: 0.85 },
  },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

/**
 * Full-screen cinematic splash shown once per session: the Prime emblem
 * resolves into view with a single blue light sweep, the wordmark and
 * slogan follow in sequence, then the whole scene dissolves forward into
 * the page on a soft blue bloom. Skippable, and omitted entirely under
 * prefers-reduced-motion.
 */
export function LoadingIntro() {
  const [show, setShow] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadyShown = sessionStorage.getItem(SESSION_KEY);

    if (alreadyShown || reduceMotion) return;

    // Defer the sessionStorage write and overflow lock until the animation
    // frame actually fires. In development, React's Strict Mode runs this
    // effect twice (mount -> cleanup -> mount); if the flag were set
    // synchronously here, the throwaway first pass would mark the intro
    // "shown" before the real pass ever got to display it, and the second
    // pass would silently skip. Deferring means the discarded first pass's
    // cancelled rAF never writes anything.
    const raf = window.requestAnimationFrame(() => {
      sessionStorage.setItem(SESSION_KEY, "1");
      document.documentElement.style.overflow = "hidden";
      setShow(true);

      timerRef.current = window.setTimeout(() => {
        setShow(false);
        document.documentElement.style.overflow = "";
      }, VISIBLE_MS);
    });

    return () => {
      window.cancelAnimationFrame(raf);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function handleSkip() {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    document.documentElement.style.overflow = "";
    setShow(false);
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          variants={overlayVariants}
          initial="visible"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-navy-radial"
        >
          <motion.div
            aria-hidden
            variants={glowVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute h-56 w-56 rounded-full sm:h-72 sm:w-72"
            style={{
              background:
                "radial-gradient(circle, rgba(61,111,180,0.6), transparent 70%)",
            }}
          />

          <div className="relative flex flex-col items-center gap-5 px-6 text-center">
            <motion.div
              variants={emblemVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative overflow-hidden"
              style={{ width: 110, height: 110 }}
            >
              <Emblem size={110} priority />
              <motion.div
                aria-hidden
                variants={sweepVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(100deg, transparent 35%, rgba(130,180,255,0.85) 50%, transparent 65%)",
                  mixBlendMode: "screen",
                }}
              />
            </motion.div>

            <motion.span
              variants={wordmarkVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="font-heading text-2xl font-semibold tracking-[0.3em] text-metal-static sm:text-4xl"
            >
              PRIME<span className="ml-3 font-light">FITNESS</span>
            </motion.span>

            <motion.span
              variants={sloganVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="text-[10px] font-medium uppercase tracking-[0.35em] text-prime-silver/80 sm:text-xs"
            >
              {site.brand.tagline}
            </motion.span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            aria-label="Skip intro"
            className="absolute bottom-7 right-7 font-heading text-[11px] font-semibold uppercase tracking-[0.3em] text-prime-silver/50 transition-colors hover:text-prime-white sm:bottom-9 sm:right-9"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
