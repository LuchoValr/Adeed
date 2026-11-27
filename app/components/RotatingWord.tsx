"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface RotatingWordProps {
  words: readonly string[];
  intervalMs?: number;
  className?: string;
}

/** Palabra que rota suavemente en el titular (estilo Notion). */
export default function RotatingWord({ words, intervalMs = 2400, className = "" }: RotatingWordProps) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), intervalMs);
    return () => clearInterval(id);
  }, [words, intervalMs, reduced]);

  const word = words[index % words.length];

  return (
    <span className={`relative inline-block whitespace-nowrap ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={word}
          initial={reduced ? false : { opacity: 0, y: "0.45em", filter: "blur(4px)" }}
          animate={{ opacity: 1, y: "0em", filter: "blur(0px)" }}
          exit={reduced ? undefined : { opacity: 0, y: "-0.45em", filter: "blur(4px)" }}
          transition={{ duration: 0.38, ease: [0.2, 0.8, 0.2, 1] }}
          className="inline-block text-gradient-animated"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
