"use client";

import { useId, useRef, useState, type PointerEvent } from "react";

const ROWS = [
  { label: "procesos manuales", width: 46 },
  { label: "datos duplicados", width: 36 },
  { label: "tiempos muertos", width: 52 },
  { label: "tareas repetidas", width: 30 },
  { label: "flujos desconectados", width: 42 },
] as const;

function DocContent() {
  return (
    <g>
      <rect x="34" y="26" width="252" height="168" rx="12" fill="rgba(255,255,255,0.035)" stroke="rgba(170,217,249,0.22)" />
      <text x="52" y="48" fontSize="9" fontWeight="700" letterSpacing="2.4" fill="#aad9f9" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
        DIAGNÓSTICO
      </text>
      <line x1="52" y1="56" x2="160" y2="56" stroke="rgba(170,217,249,0.28)" />

      {ROWS.map((row, i) => (
        <g key={row.label}>
          <circle cx="54" cy={74 + i * 18} r="2" fill="#b0b0ea" opacity="0.75" />
          <text
            x="63"
            y={77 + i * 18}
            fontSize="9.5"
            fill="rgba(244,246,255,0.66)"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            {row.label}
          </text>
          <rect x="226" y={71 + i * 18} width={row.width} height="4" rx="2" fill="rgba(170,217,249,0.3)" />
        </g>
      ))}

      <rect x="52" y="166" width="96" height="17" rx="8.5" fill="rgba(170,217,249,0.1)" stroke="rgba(170,217,249,0.28)" />
      <text x="61" y="178" fontSize="7.5" fontWeight="700" letterSpacing="1.4" fill="#aad9f9" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
        OPORTUNIDAD IA
      </text>
    </g>
  );
}

/** Lupa que sigue al puntero y amplía el diagnóstico. */
export default function AnalizaVisual() {
  const clipId = useId().replace(/[:]/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  const [lens, setLens] = useState({ x: 186, y: 104 });
  const [moved, setMoved] = useState(false);

  const moveLens = (e: PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 320;
    const y = ((e.clientY - rect.top) / rect.height) * 220;
    setLens({
      x: Math.min(252, Math.max(52, x)),
      y: Math.min(152, Math.max(52, y)),
    });
    if (!moved) setMoved(true);
  };

  return (
    <div className="absolute inset-0">
      <svg
        ref={svgRef}
        viewBox="0 0 320 220"
        className="h-full w-full cursor-none touch-pan-y select-none"
        onPointerMove={moveLens}
        onPointerDown={moveLens}
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx={lens.x} cy={lens.y} r="44" />
          </clipPath>
        </defs>

        <DocContent />

        <g clipPath={`url(#${clipId})`}>
          <g transform={`translate(${lens.x} ${lens.y}) scale(1.8) translate(${-lens.x} ${-lens.y})`}>
            <DocContent />
          </g>
        </g>

        <circle cx={lens.x} cy={lens.y} r="44" fill="rgba(170,217,249,0.05)" />
        <circle
          cx={lens.x}
          cy={lens.y}
          r="52"
          fill="none"
          stroke="rgba(170,217,249,0.28)"
          strokeWidth="1"
          strokeDasharray="3 7"
          className="lens-orbit"
          style={{ transformBox: "view-box", transformOrigin: `${lens.x}px ${lens.y}px` }}
        />
        <circle cx={lens.x} cy={lens.y} r="44" fill="none" stroke="rgba(170,217,249,0.9)" strokeWidth="2.5" />
        <circle cx={lens.x} cy={lens.y} r="38" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <path
          d={`M ${lens.x - 26} ${lens.y - 16} A 32 32 0 0 1 ${lens.x - 6} ${lens.y - 30}`}
          fill="none"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1={lens.x + 31}
          y1={lens.y + 31}
          x2={lens.x + 56}
          y2={lens.y + 56}
          stroke="rgba(176,176,234,0.9)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <line
          x1={lens.x + 33}
          y1={lens.y + 33}
          x2={lens.x + 54}
          y2={lens.y + 54}
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <p
        className={`pointer-events-none absolute inset-x-0 bottom-1.5 text-center text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--color-fg-dim)] transition-opacity duration-300 ${
          moved ? "opacity-0" : "opacity-80"
        }`}
      >
        Mueve la lupa sobre el texto
      </p>
    </div>
  );
}
