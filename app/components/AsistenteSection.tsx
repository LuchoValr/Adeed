"use client";

import { motion, useReducedMotion } from "motion/react";
import { Bot, Check, Lock, Mail } from "lucide-react";
import { SITE } from "@/app/lib/content";
import Reveal from "@/app/components/Reveal";

const FEATURES = [
  "Responderá con la información real de tu empresa",
  "Calificará leads y agendará reuniones",
  "Disparará acciones en tus sistemas",
] as const;

const notify = () => {
  const subject = encodeURIComponent("Avísame cuando el asistente de adeed esté listo");
  const body = encodeURIComponent(
    "Hola equipo de adeed, quiero que me avisen cuando el asistente esté disponible para probarlo."
  );
  window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
};

/**
 * Asistente adeed: todavía en desarrollo.
 * No mostramos una demo falsa; anunciamos su llegada y ofrecemos aviso por email.
 */
export default function AsistenteSection() {
  const reduced = useReducedMotion();

  return (
    <section id="demo" className="relative py-20 md:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="kicker">Asistente adeed</span>
          <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-black leading-tight tracking-tight">
            Nuestro asistente está en camino
          </h2>
          <p className="mt-4 text-lg text-[var(--color-fg-muted)]">
            Lo estamos entrenando con información real y flujos de trabajo de verdad. Todavía no está
            disponible, así que preferimos no mostrarte una demo de mentira.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <div className="glass-strong relative mx-auto max-w-3xl overflow-hidden rounded-3xl">
            {/* Barrido decorativo */}
            {!reduced && (
              <motion.span
                className="pointer-events-none absolute inset-0 -z-0 bg-[linear-gradient(105deg,transparent_35%,rgba(170,217,249,0.09)_50%,transparent_65%)] bg-[length:250%_100%]"
                aria-hidden="true"
                animate={{ backgroundPosition: ["150% 0%", "-50% 0%"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />
            )}

            <div className="relative p-7 sm:p-10">
              {/* Estado */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(170,217,249,0.35)] bg-[rgba(170,217,249,0.09)] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-accent)]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="asistente-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)]" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                  </span>
                  Coming soon
                </span>
                <span className="rounded-full border border-[var(--color-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-fg-dim)]">
                  En desarrollo
                </span>
              </div>

              {/* Icono */}
              <div className="mt-8 flex justify-center">
                <div className="relative grid h-20 w-20 place-items-center rounded-2xl border border-[rgba(170,217,249,0.28)] bg-[linear-gradient(145deg,rgba(34,25,119,0.95),rgba(58,47,166,0.85))] shadow-[0_0_50px_rgba(109,94,252,0.35)]">
                  <Bot size={34} className="text-[var(--color-accent)]" aria-hidden="true" />
                  <span
                    className="asistente-orbit absolute -inset-2.5 rounded-[22px] border border-dashed border-[rgba(170,217,249,0.25)]"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute -bottom-2 -right-2 grid h-7 w-7 place-items-center rounded-full border border-[var(--color-line-strong)] bg-[var(--color-ink-900)] text-[var(--color-fg-dim)]"
                    aria-hidden="true"
                  >
                    <Lock size={12} />
                  </span>
                </div>
              </div>

              {/* Progreso */}
              <div className="mx-auto mt-8 max-w-sm">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-fg-dim)]">
                  <span>Construcción</span>
                  <span className="text-[var(--color-accent)]">fase beta privada</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="asistente-progress h-full rounded-full bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-lavender)] to-[var(--color-accent)] bg-[length:200%_100%]"
                    initial={reduced ? false : { width: "0%" }}
                    whileInView={{ width: "68%" }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
                  />
                </div>
              </div>

              {/* Qué hará */}
              <ul className="mx-auto mt-8 grid max-w-xl gap-2.5 text-left sm:grid-cols-3">
                {FEATURES.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 rounded-xl border border-[var(--color-line)] bg-white/[0.025] px-3 py-2.5 text-xs leading-snug text-[var(--color-fg-muted)]"
                  >
                    <Check size={13} className="mt-0.5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button onClick={notify} className="btn btn-primary">
                  <Mail size={16} aria-hidden="true" />
                  Avísame cuando esté listo
                </button>
                <a
                  href="#solucion"
                  className="btn btn-ghost"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("solucion")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
                  }}
                >
                  Mientras tanto, ver soluciones
                </a>
              </div>

              <p className="mt-5 text-center text-[11px] text-[var(--color-fg-dim)]">
                Sin demos falsas: te escribimos cuando funcione de verdad. No guardamos tus datos.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
