"use client";

import { useRef, useState, type PointerEvent } from "react";
import { RotateCcw } from "lucide-react";

type Point = { x: number; y: number };

const START: Point = { x: 232, y: 156 };

function clampPoint(x: number, y: number): Point {
  return {
    x: Math.min(286, Math.max(34, x)),
    y: Math.min(196, Math.max(24, y)),
  };
}

/** Papel con lápiz: mantén pulsado y dibuja. */
export default function DisenaVisual() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [strokes, setStrokes] = useState<Point[][]>([]);
  const [cursor, setCursor] = useState<Point>(START);
  const [drawing, setDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);

  const toPoint = (e: PointerEvent<SVGSVGElement>): Point => {
    const rect = svgRef.current!.getBoundingClientRect();
    return clampPoint(
      ((e.clientX - rect.left) / rect.width) * 320,
      ((e.clientY - rect.top) / rect.height) * 220
    );
  };

  const onPointerDown = (e: PointerEvent<SVGSVGElement>) => {
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* puntero sintético o no activo */
    }
    const p = toPoint(e);
    setCursor(p);
    setDrawing(true);
    setHasDrawn(true);
    setStrokes((prev) => [...prev, [p]]);
  };

  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    const p = toPoint(e);
    setCursor(p);
    if (!drawing) return;

    setStrokes((prev) => {
      const last = prev[prev.length - 1];
      if (!last) return prev;
      const previous = last[last.length - 1];
      if (Math.hypot(p.x - previous.x, p.y - previous.y) < 1.2) return prev;
      const next = [...prev];
      next[next.length - 1] = [...last, p].slice(-500);
      return next;
    });
  };

  const stopDrawing = (e: PointerEvent<SVGSVGElement>) => {
    setDrawing(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      /* puntero sintético o no activo */
    }
  };

  const clear = () => {
    setStrokes([]);
    setHasDrawn(false);
  };

  return (
    <div className="absolute inset-0">
      <svg
        ref={svgRef}
        viewBox="0 0 320 220"
        className="h-full w-full cursor-none touch-none select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrawing}
        onPointerCancel={stopDrawing}
        onPointerLeave={() => {
          if (!drawing) setCursor(START);
        }}
        aria-hidden="true"
      >
        <defs>
          <pattern id="pencilGrid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(34,25,119,0.09)" strokeWidth="1" />
          </pattern>
          <filter id="paperShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#040314" floodOpacity="0.5" />
          </filter>
          <filter id="pencilShadow" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#040314" floodOpacity="0.35" />
          </filter>
        </defs>

        {/* Papel */}
        <g filter="url(#paperShadow)">
          <rect x="26" y="16" width="268" height="188" rx="10" fill="#f6f3ea" />
          <rect x="26" y="16" width="268" height="188" rx="10" fill="url(#pencilGrid)" />
        </g>

        {/* Boceto de referencia */}
        <g opacity="0.42" fill="none" stroke="#221977" strokeWidth="1" strokeDasharray="3 4">
          <rect x="54" y="52" width="48" height="26" rx="6" />
          <rect x="218" y="52" width="48" height="26" rx="6" />
          <rect x="54" y="142" width="48" height="26" rx="6" />
          <rect x="218" y="142" width="48" height="26" rx="6" />
          <rect x="124" y="90" width="72" height="40" rx="8" />
          <path d="M102 65 C 114 65, 116 92, 124 104" />
          <path d="M218 65 C 206 65, 204 92, 196 104" />
          <path d="M102 155 C 114 155, 116 128, 124 116" />
          <path d="M218 155 C 206 155, 204 128, 196 116" />
        </g>
        <g fill="#221977" opacity="0.34" fontFamily="ui-monospace, monospace" fontSize="6.5" textAnchor="middle">
          <text x="78" y="69">datos</text>
          <text x="242" y="69">flujo</text>
          <text x="78" y="159">IA</text>
          <text x="242" y="159">métrica</text>
          <text x="160" y="114">solución</text>
        </g>

        {/* Trazos del usuario */}
        {strokes.map((stroke, i) => (
          <polyline
            key={i}
            points={stroke.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="#2b2a4a"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
          />
        ))}

        {/* Lápiz */}
        <g transform={`translate(${cursor.x} ${cursor.y}) rotate(-38)`} filter="url(#pencilShadow)">
          <polygon points="0,0 16,-7 16,7" fill="#e7b27f" />
          <polygon points="0,0 5,-2.2 5,2.2" fill="#1b1a33" />
          <rect x="16" y="-7" width="52" height="14" rx="2" fill="#aad9f9" />
          <rect x="16" y="-7" width="52" height="4" rx="2" fill="#d7ecfc" opacity="0.8" />
          <rect x="16" y="2" width="52" height="5" fill="#8fd0f5" opacity="0.55" />
          <rect x="68" y="-7" width="6" height="14" fill="#b0b0ea" />
          <rect x="74" y="-7" width="10" height="14" rx="3" fill="#e8a1b0" />
        </g>
      </svg>

      {strokes.length > 0 && (
        <button
          type="button"
          onClick={clear}
          aria-label="Borrar dibujo"
          className="absolute right-2 top-2 z-10 grid h-7 w-7 place-items-center rounded-full border border-[var(--color-line)] bg-[rgba(8,7,26,0.72)] text-[var(--color-fg-dim)] transition-colors hover:text-[var(--color-accent)]"
        >
          <RotateCcw size={13} aria-hidden="true" />
        </button>
      )}

      {!hasDrawn && (
        <p className="pointer-events-none absolute inset-x-0 bottom-1.5 text-center text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--color-fg-dim)] opacity-80">
          Mantén pulsado y dibuja
        </p>
      )}
    </div>
  );
}
