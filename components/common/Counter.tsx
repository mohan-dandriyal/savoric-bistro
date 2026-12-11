"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";

export default function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  useEffect(() => {
    const element = ref.current;
    if (!seen || !element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, value, { duration: 1.6, ease: "easeOut", onUpdate: (current) => { element.textContent = String(Math.round(current)); } });
    return () => { controls.stop(); element.textContent = String(value); };
  }, [seen, value]);
  return <span ref={ref}>{value}</span>;
}
