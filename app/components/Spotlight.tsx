"use client";

import { useCallback, type CSSProperties, type MouseEvent, type ReactNode } from "react";

interface SpotlightProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/** Tarjeta glass con borde/luz que siguen el cursor. */
export default function Spotlight({ children, className = "", style }: SpotlightProps) {
  const onMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div className={`glass spotlight-card ${className}`} style={style} onMouseMove={onMouseMove}>
      {children}
    </div>
  );
}
