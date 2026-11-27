"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Workflow, Bot, Plug, Compass, Check, ArrowRight } from "lucide-react";
import { SERVICIOS, SITE } from "@/app/lib/content";
import Reveal from "@/app/components/Reveal";
import TiltCard from "@/app/components/TiltCard";

const ICONS = { Workflow, Bot, Plug, Compass } as const;

const openMail = (subject: string) => {
  const body = encodeURIComponent(`Hola equipo de ${SITE.name}, me interesa: ${subject}.`);
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
};

export default function SolucionesSection() {
  const [activeId, setActiveId] = useState<string>(SERVICIOS[0].id);
  const active = SERVICIOS.find((s) => s.id === activeId) ?? SERVICIOS[0];
  const ActiveIcon = ICONS[active.icon as keyof typeof ICONS];

  return (
    <section id="solucion" className="relative py-20 md:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-line-strong)] to-transparent" aria-hidden="true" />

      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="kicker">La solución</span>
          <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-black leading-tight tracking-tight">
            Automatización e <span className="text-gradient">IA</span> para problemas reales
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--color-fg-muted)]">
            Diseñamos soluciones prácticas que conectan tus herramientas, automatizan procesos y ponen la inteligencia
            artificial a trabajar a tu favor.
          </p>
        </Reveal>

        {/* Explorador de servicios — pestañas que cambian la previsualización */}
        <Reveal delay={120} className="mt-12">
          {/* Fila de pestañas clicables */}
          <div role="tablist" aria-label="Servicios" className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
            {SERVICIOS.map((s) => {
              const Icon = ICONS[s.icon as keyof typeof ICONS];
              const isActive = s.id === activeId;
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${s.id}`}
                  id={`tab-${s.id}`}
                  onClick={() => setActiveId(s.id)}
                  className={`relative flex shrink-0 items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-bold transition-all duration-300 ${
                    isActive
                      ? "border-[var(--color-line-strong)] bg-[rgba(170,217,249,0.10)] text-[var(--color-accent)]"
                      : "border-[var(--color-line)] bg-white/[0.03] text-[var(--color-fg-muted)] hover:bg-white/[0.06] hover:text-[var(--color-fg)]"
                  }`}
                >
                  <Icon size={17} aria-hidden="true" />
                  {s.title}
                  {isActive && (
                    <motion.span
                      layoutId="tab-underline"
                      className="absolute -bottom-1 left-4 right-4 h-0.5 rounded-full bg-[var(--color-accent)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              id={`panel-${active.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${active.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
              className="glass-strong mt-4 rounded-3xl p-7 md:p-9"
            >
              <div className="grid gap-8 md:grid-cols-[1.15fr_1fr]">
                <div>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-[var(--color-line-strong)] bg-[rgba(170,217,249,0.10)] text-[var(--color-accent)]">
                    <ActiveIcon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-2xl font-black tracking-tight">{active.title}</h3>
                  <p className="mt-3 leading-relaxed text-[var(--color-fg-muted)]">{active.desc}</p>
                  <button
                    onClick={() => openMail(active.title)}
                    className="btn btn-primary mt-6"
                  >
                    Quiero {active.title.toLowerCase()}
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
                <ul className="space-y-3">
                  {active.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 rounded-xl border border-[var(--color-line)] bg-white/[0.03] p-3.5 text-sm text-[var(--color-fg-muted)]">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[rgba(170,217,249,0.12)] text-[var(--color-accent)]">
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                      </span>
                      {b}
                    </li>
                  ))}
                  <li className="rounded-xl border border-[var(--color-line-strong)] bg-[rgba(170,217,249,0.07)] p-3.5 text-sm font-bold text-[var(--color-accent)]">
                    {active.metric}
                  </li>
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>

        {/* Tarjetas resumen con efecto 3D */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICIOS.map((s, i) => {
            const Icon = ICONS[s.icon as keyof typeof ICONS];
            return (
              <Reveal key={s.id} delay={i * 80}>
                <TiltCard className="h-full">
                  <button
                    onClick={() => setActiveId(s.id)}
                    className={`spotlight-card h-full w-full rounded-2xl border p-5 text-left transition-colors duration-300 ${
                      s.id === activeId
                        ? "border-[var(--color-line-strong)] bg-[rgba(170,217,249,0.06)]"
                        : "border-[var(--color-line)] bg-white/[0.025] hover:bg-white/[0.05]"
                    }`}
                  >
                    <Icon size={20} className="text-[var(--color-accent)]" aria-hidden="true" />
                    <h4 className="mt-3 font-extrabold">{s.title}</h4>
                    <p className="mt-1.5 text-sm text-[var(--color-fg-dim)]">{s.short}</p>
                  </button>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
