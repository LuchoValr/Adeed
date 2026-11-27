"use client";

import { motion, useReducedMotion } from "motion/react";
import { Cog, Cpu, Database, Plug, Sparkles, Users } from "lucide-react";

const NODES = [
  { label: "Datos", icon: Database, left: "18%", top: "26%", delay: 0.12 },
  { label: "API", icon: Plug, left: "82%", top: "26%", delay: 0.2 },
  { label: "CRM", icon: Users, left: "18%", top: "74%", delay: 0.28 },
  { label: "IA", icon: Sparkles, left: "82%", top: "74%", delay: 0.36 },
] as const;

const PATHS = [
  "M58 57 C 96 57, 118 82, 160 110",
  "M262 57 C 224 57, 202 82, 160 110",
  "M58 163 C 96 163, 118 138, 160 110",
  "M262 163 C 224 163, 202 138, 160 110",
];

/** Sistema en marcha: nodos, conexiones y engranajes. */
export default function ImplementaVisual() {
  const reduced = useReducedMotion();

  return (
    <div className="absolute inset-0 overflow-hidden">
      <Cog size={124} className="impl-gear absolute inset-0 m-auto text-[rgba(170,217,249,0.06)]" aria-hidden="true" />
      <Cog
        size={24}
        className="impl-gear-reverse absolute left-[calc(50%-12px)] top-3 text-[rgba(176,176,234,0.3)]"
        aria-hidden="true"
      />

      <svg viewBox="0 0 320 220" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="implLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#aad9f9" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#aad9f9" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        {PATHS.map((d, i) => (
          <g key={d}>
            <path d={d} stroke="rgba(170,217,249,0.16)" strokeWidth="1.2" />
            <path
              d={d}
              stroke="url(#implLine)"
              strokeWidth="1.6"
              strokeDasharray="5 9"
              className="impl-flow"
              style={{ animationDelay: `${i * -0.35}s` }}
            />
          </g>
        ))}
        <circle cx="160" cy="110" r="3" fill="#aad9f9" />
      </svg>

      {NODES.map((node) => {
        const Icon = node.icon;
        return (
          <div
            key={node.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: node.left, top: node.top }}
          >
            <motion.div
              className="flex items-center gap-1.5 rounded-xl border border-[var(--color-line)] bg-[rgba(8,7,26,0.74)] px-2 py-1.5 shadow-[0_8px_20px_rgba(4,3,20,0.35)]"
              initial={reduced ? false : { opacity: 0, scale: 0.8, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: node.delay, type: "spring", stiffness: 220, damping: 18 }}
            >
              <Icon size={12} className="text-[var(--color-accent)]" aria-hidden="true" />
              <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--color-fg-muted)]">
                {node.label}
              </span>
            </motion.div>
          </div>
        );
      })}

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          className="relative grid h-16 w-16 place-items-center rounded-2xl border border-[rgba(170,217,249,0.4)] bg-[linear-gradient(145deg,rgba(34,25,119,0.95),rgba(58,47,166,0.9))] shadow-[0_0_45px_rgba(109,94,252,0.4)]"
          initial={reduced ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.05, type: "spring", stiffness: 200, damping: 16 }}
        >
          <Cpu size={26} className="text-[var(--color-accent)]" aria-hidden="true" />
          <span
            className="impl-orbit absolute -inset-2 rounded-[20px] border border-dashed border-[rgba(170,217,249,0.28)]"
            aria-hidden="true"
          />
          <span
            className="impl-blink absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[var(--color-accent)] shadow-[0_0_10px_#aad9f9]"
            aria-hidden="true"
          />
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-2 flex flex-col items-center gap-1.5">
        <div className="h-1 w-24 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-lavender)]"
            initial={reduced ? false : { width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ delay: reduced ? 0 : 0.6, duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
          />
        </div>
        <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-[var(--color-fg-dim)]">
          Sistema en marcha
        </span>
      </div>
    </div>
  );
}
