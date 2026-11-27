"use client";

import { motion, useReducedMotion } from "motion/react";

/* Flujo de automatización animado (SVG) */
const NODES = [
  { id: "msg", label: "Mensaje", x: 30, icon: "✉" },
  { id: "ia", label: "IA", x: 150, icon: "✦" },
  { id: "rules", label: "Reglas", x: 270, icon: "⚙" },
  { id: "app", label: "Tus apps", x: 390, icon: "⚡" },
] as const;

export default function AutomationFlow() {
  const reduced = useReducedMotion();

  return (
    <div className="glass-strong relative w-full overflow-hidden rounded-3xl p-5 sm:p-7">
      <div className="mb-4 flex items-center justify-between">
        <span className="kicker">Flujo en vivo</span>
        <span className="flex items-center gap-2 text-xs font-semibold text-[var(--color-fg-dim)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
          </span>
          Simulación
        </span>
      </div>

      <svg viewBox="0 0 440 190" className="w-full" role="img" aria-label="Diagrama animado: un mensaje entra, la IA lo interpreta, se aplican reglas y se ejecuta acción en tus apps">
        <defs>
          <linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#aad9f9" />
            <stop offset="100%" stopColor="#b0b0ea" />
          </linearGradient>
          <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3a2fa6" />
            <stop offset="100%" stopColor="#221977" />
          </radialGradient>
        </defs>

        {/* Líneas de conexión */}
        {NODES.slice(0, -1).map((node, i) => {
          const next = NODES[i + 1];
          const x1 = node.x + 44;
          const x2 = next.x - 44;
          return (
            <g key={node.id}>
              <line x1={x1} y1={80} x2={x2} y2={80} stroke="rgba(170,217,249,0.18)" strokeWidth={2} />
              {!reduced && (
                <line x1={x1} y1={80} x2={x2} y2={80} stroke="url(#flowGrad)" strokeWidth={2.4} className="flow-line" />
              )}
              {/* paquete de datos */}
              {!reduced && (
                <motion.circle
                  r={4}
                  cy={80}
                  fill="#aad9f9"
                  initial={{ cx: x1, opacity: 0 }}
                  animate={{ cx: [x1, x2], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
                />
              )}
            </g>
          );
        })}

        {/* Nodos */}
        {NODES.map((node, i) => (
          <motion.g
            key={node.id}
            initial={reduced ? false : { opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            style={{ transformOrigin: `${node.x}px 80px` }}
          >
            <circle cx={node.x} cy={80} r={40} fill="url(#nodeGrad)" stroke="rgba(170,217,249,0.4)" strokeWidth={1.5} className="flow-node" />
            <text x={node.x} y={76} textAnchor="middle" fontSize="20" fill="#aad9f9">
              {node.icon}
            </text>
            <text x={node.x} y={96} textAnchor="middle" fontSize="11" fontWeight="700" fill="#f4f6ff">
              {node.label}
            </text>
          </motion.g>
        ))}

        {/* Estado final */}
        <motion.g
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <rect x={120} y={150} width={200} height={26} rx={13} fill="rgba(170,217,249,0.12)" stroke="rgba(170,217,249,0.3)" />
          <text x={220} y={167} textAnchor="middle" fontSize="11" fontWeight="700" fill="#aad9f9">
            ✓ Hecho automáticamente
          </text>
        </motion.g>
      </svg>
    </div>
  );
}
