"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";

const SIZE = 144;
const HALF = SIZE / 2;
const PALETTE = ["#aad9f9", "#b0b0ea", "#6d5efc", "#c7c7f2", "#f5c26b", "#f4f6ff"];

const FACES = [
  { key: "front", color: PALETTE[0], transform: `translateZ(${HALF}px)` },
  { key: "back", color: PALETTE[1], transform: `rotateY(180deg) translateZ(${HALF}px)` },
  { key: "right", color: PALETTE[2], transform: `rotateY(90deg) translateZ(${HALF}px)` },
  { key: "left", color: PALETTE[3], transform: `rotateY(-90deg) translateZ(${HALF}px)` },
  { key: "top", color: PALETTE[4], transform: `rotateX(90deg) translateZ(${HALF}px)` },
  { key: "bottom", color: PALETTE[5], transform: `rotateX(-90deg) translateZ(${HALF}px)` },
] as const;

/** Cubo tipo Rubik que se arma y se resuelve. */
export default function OptimizaVisual() {
  const reduced = useReducedMotion();
  const [solved, setSolved] = useState(!!reduced);

  const scrambled = useMemo(
    () =>
      Array.from(
        { length: 54 },
        (_, i) => PALETTE[(i * 7 + Math.floor(i / 9) * 3) % PALETTE.length]
      ),
    []
  );

  useEffect(() => {
    if (reduced) {
      setSolved(true);
      return;
    }
    const timer = window.setTimeout(() => setSolved(true), 1600);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <div className="absolute inset-0">
      <div
        className="absolute left-1/2 top-[54%] h-24 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(109,94,252,0.28),transparent_70%)] blur-2xl"
        aria-hidden="true"
      />

      <motion.div
        className="absolute inset-0 grid place-items-center"
        style={{ perspective: "720px" }}
        whileHover={reduced ? undefined : { scale: 1.04 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <div
          className="cubo relative"
          style={{ width: SIZE, height: SIZE, transformStyle: "preserve-3d" }}
          aria-hidden="true"
        >
          {FACES.map((face, fi) => (
            <div
              key={face.key}
              className="absolute inset-0"
              style={{ transform: face.transform, transformStyle: "preserve-3d" }}
            >
              <motion.div
                className="cubo-cara absolute inset-0"
                style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                initial={
                  reduced
                    ? false
                    : { opacity: 0, z: 220, rotateX: 32, rotateY: -24, scale: 0.6 }
                }
                animate={{ opacity: 1, z: 0, rotateX: 0, rotateY: 0, scale: 1 }}
                transition={{ delay: fi * 0.09, type: "spring", stiffness: 110, damping: 14 }}
              >
                <div className="grid h-full w-full grid-cols-3 grid-rows-3 gap-1 rounded-[6px] bg-[#08071a] p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
                  {Array.from({ length: 9 }, (_, si) => {
                    const idx = fi * 9 + si;
                    return (
                      <span
                        key={si}
                        className="rounded-[3px]"
                        style={{
                          backgroundColor: solved ? face.color : scrambled[idx],
                          transition: `background-color 0.55s ease ${solved ? (si + fi) * 0.025 : 0}s`,
                          boxShadow:
                            "inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -2px 4px rgba(0,0,0,0.2)",
                        }}
                      />
                    );
                  })}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
        <motion.div
          className="flex items-center gap-1.5 rounded-full border border-[var(--color-line)] bg-[rgba(8,7,26,0.7)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--color-fg-dim)]"
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduced ? 0 : 2.3, duration: 0.4 }}
        >
          <Check size={11} className="text-[var(--color-accent)]" aria-hidden="true" />
          Optimización aplicada
        </motion.div>
      </div>
    </div>
  );
}
