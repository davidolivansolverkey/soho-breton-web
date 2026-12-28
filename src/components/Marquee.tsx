"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMotionPreference } from "@/components/MotionPreferenceProvider";

const MARQUEE_TEXT = "SOHO ★ LOGROÑO ★ TARDEO ★ HITS ★ 80s ★ 90s ★ COPAS ★ TERRAZA ★";

export default function Marquee() {
  const prefersReducedMotion = useReducedMotion();
  const { motionPaused, toggleMotion } = useMotionPreference();
  const paused = Boolean(prefersReducedMotion) || motionPaused;

  return (
    <div
      className="relative overflow-hidden bg-[#080808] border-t border-b border-white/5"
      style={{ paddingTop: "1.25rem", paddingBottom: "1.25rem" }}
    >
      <div className="overflow-hidden" aria-hidden="true">
        <motion.div
          className="flex whitespace-nowrap"
          animate={paused ? { x: 0 } : { x: [0, "-50%"] }}
          transition={
            paused
              ? { duration: 0 }
              : { duration: 25, repeat: Infinity, ease: "linear" }
          }
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="marquee-text text-2xl md:text-4xl font-bold uppercase tracking-widest mx-8"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              {MARQUEE_TEXT}
            </span>
          ))}
        </motion.div>
      </div>

      <button
        type="button"
        className="marquee-pause-btn"
        onClick={toggleMotion}
        aria-pressed={paused}
        aria-label={paused ? "Reanudar animaciones" : "Pausar animaciones"}
      >
        {paused ? "Reanudar animaciones" : "Pausar animaciones"}
      </button>
    </div>
  );
}
