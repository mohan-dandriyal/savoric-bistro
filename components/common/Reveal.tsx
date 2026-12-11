"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const offsets = {
  up: { y: 48 },
  left: { x: -40, clipPath: "inset(-30px 90% -30px -30px)" },
  right: { x: 40, clipPath: "inset(-30px -30px -30px 90%)" },
  zoom: { scale: 0.88 },
};

export default function Reveal({ children, from = "up", delay = 0, className = "" }: { children: ReactNode; from?: keyof typeof offsets; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={`reveal ${className}`}
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, ...((from === "left" || from === "right") && { clipPath: "inset(-30px -30px -30px -30px)" }) }}
      viewport={{ once: true, amount: 0.01 }}
      transition={reduced ? { duration: 0 } : { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
