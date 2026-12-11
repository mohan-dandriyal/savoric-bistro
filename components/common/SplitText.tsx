"use client";

import { motion, MotionConfig, type Variants } from "motion/react";

const word: Variants = {
  hidden: { y: "110%", rotate: 4 },
  show: { y: 0, rotate: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

function Words({ text }: { text: string }) {
  return text.split(" ").map((part, index) => <span key={index}><span className="word"><motion.span variants={word}>{part}</motion.span></span>{" "}</span>);
}

// A heading whose words rise into place, one after another, as it scrolls into view.
export default function SplitText({ text, emphasis, as = "h2", onLoad = false, breakLine = false }: { text: string; emphasis?: string; as?: "h1" | "h2"; onLoad?: boolean; breakLine?: boolean }) {
  const Heading = as === "h1" ? motion.h1 : motion.h2;
  const trigger = onLoad ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.4 } };
  return (
    <MotionConfig reducedMotion="user">
      <Heading initial="hidden" {...trigger} transition={{ staggerChildren: 0.08 }}>
        <Words text={text} />
        {emphasis && <>{breakLine && <br />}<em><Words text={emphasis} /></em></>}
      </Heading>
    </MotionConfig>
  );
}
