"use client";

import { useEffect, useRef, useState } from "react";

interface CounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  /** Texto plano alternativo (p. ej. "<3"). Si existe, no anima números. */
  raw?: string;
  className?: string;
}

/** Número que cuenta desde 0 al entrar en viewport. */
export default function Counter({ value, prefix = "", suffix = "", raw, className = "" }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(raw ? raw : `${prefix}0${suffix}`);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finalText = raw ? raw : `${prefix}${value.toLocaleString("es-CO")}${suffix}`;

    if (reduced) {
      setDisplay(finalText);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const duration = 1400;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          if (raw) {
            setDisplay(progress >= 1 ? raw : "");
          } else {
            setDisplay(`${prefix}${Math.round(value * eased).toLocaleString("es-CO")}${suffix}`);
          }
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, prefix, suffix, raw]);

  return (
    <span ref={ref} className={className}>
      {display || "\u00A0"}
    </span>
  );
}
