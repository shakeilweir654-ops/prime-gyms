"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Emblem } from "@/components/brand/Emblem";

const SESSION_KEY = "prime-intro-shown";
const VISIBLE_MS = 1000;

export function LoadingIntro() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadyShown = sessionStorage.getItem(SESSION_KEY);

    if (alreadyShown || reduceMotion) return;

    sessionStorage.setItem(SESSION_KEY, "1");
    document.documentElement.style.overflow = "hidden";

    const raf = window.requestAnimationFrame(() => setShow(true));

    const timer = window.setTimeout(() => {
      setShow(false);
      document.documentElement.style.overflow = "";
    }, VISIBLE_MS);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-prime-black [perspective:800px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotateY: -90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="shimmer-sweep"
          >
            <Emblem size={72} priority />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
