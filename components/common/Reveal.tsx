"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const offsets = {
  up: { y: 48 },
  left: { x: -56 },
  right: { x: 56 },
  zoom: { scale: 0.92 },
};

export default function Reveal({ children, from = "up", delay = 0, className = "" }: { children: ReactNode; from?: keyof typeof offsets; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={`reveal ${className}`}
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={reduced ? { duration: 0 } : { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
