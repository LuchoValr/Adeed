"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { PROCESO_STEPS } from "@/app/lib/content";
import Reveal from "@/app/components/Reveal";
import AnalizaVisual from "@/app/components/proceso/AnalizaVisual";
import DisenaVisual from "@/app/components/proceso/DisenaVisual";
import ImplementaVisual from "@/app/components/proceso/ImplementaVisual";
import OptimizaVisual from "@/app/components/proceso/OptimizaVisual";

const VISUALS = [AnalizaVisual, DisenaVisual, ImplementaVisual, OptimizaVisual];

export default function ProcesoSection() {
  const [active, setActive] = useState(0);
  const step = PROCESO_STEPS[active];
  const Visual = VISUALS[active] ?? AnalizaVisual;

  return (
    <section id="funcionamiento" className="relative py-20 md:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-line-strong)] to-transparent" aria-hidden="true" />

      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="kicker">Cómo trabajamos</span>
          <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-black leading-tight tracking-tight">
            Cómo trabajamos en 4 pasos
          </h2>
          <p className="mt-4 text-[var(--color-fg-muted)]">Selecciona un paso para ver el detalle.</p>
        </Reveal>

        <Reveal delay={120} className="mt-12">
          {/* Pasos clicables */}
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESO_STEPS.map((s, i) => {
              const isActive = i === active;
              return (
                <li key={s.n}>
                  <button
                    onClick={() => setActive(i)}
                    aria-expanded={isActive}
                    aria-controls="proceso-detalle"
                    className={`group relative h-full w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[var(--color-line-strong)] bg-[rgba(170,217,249,0.07)]"
                        : "border-[var(--color-line)] bg-white/[0.025] hover:bg-white/[0.05]"
                    }`}
                  >
                    <span
                      className={`block text-3xl font-black tracking-tight transition-colors ${
                        isActive ? "text-[var(--color-accent)]" : "text-[rgba(176,176,234,0.4)] group-hover:text-[var(--color-lavender)]"
                      }`}
                    >
                      {s.n}
                    </span>
                    <span className="mt-2 block font-extrabold">{s.title}</span>
                    <span className="mt-1 block text-sm text-[var(--color-fg-dim)]">{s.short}</span>
                    {isActive && (
                      <motion.span
                        layoutId="proceso-bar"
                        className="absolute inset-x-5 -bottom-px h-0.5 rounded-full bg-[var(--color-accent)]"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Barra de progreso */}
          <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-lavender)]"
              initial={false}
              animate={{ width: `${((active + 1) / PROCESO_STEPS.length) * 100}%` }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            />
          </div>

          {/* Detalle: se remonta en cada paso para reiniciar su animación */}
          <motion.div
            key={step.n}
            id="proceso-detalle"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="glass mt-4 rounded-2xl p-5 sm:p-6"
          >
              <div className="grid items-center gap-6 md:grid-cols-[1.05fr_0.95fr]">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--color-line-strong)] bg-[rgba(170,217,249,0.08)] text-sm font-black text-[var(--color-accent)]">
                    {step.n}
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-fg-dim)]">Paso {step.n}</p>
                    <h3 className="mt-1 text-lg font-extrabold">{step.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-[var(--color-fg-muted)]">{step.detail}</p>
                  </div>
                </div>

                <div className="proceso-canvas relative mx-auto aspect-[16/11] w-full max-w-[420px] overflow-hidden rounded-2xl border border-[var(--color-line)]">
                  <Visual />
                </div>
              </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
