"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

let lenis: Lenis | undefined;

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ autoRaf: true, anchors: true, duration: 1.8, wheelMultiplier: 0.85, touchMultiplier: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4) });
    lenis = instance;
    return () => {
      instance.destroy();
      lenis = undefined;
    };
  }, []);

  // Drop any leftover glide from the previous page so it cannot fight the new page's position.
  useEffect(() => {
    lenis?.stop();
    lenis?.start();
  }, [pathname]);

  return null;
}
