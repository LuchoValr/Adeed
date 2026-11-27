"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Building2, Users, Rocket, TrendingUp, User, Landmark } from "lucide-react";
import { PARA_QUIEN } from "@/app/lib/content";
import Reveal from "@/app/components/Reveal";

const ICONS = { Building2, Users, Rocket, TrendingUp, User, Landmark } as const;

export default function ParaQuienSection() {
  const [activeId, setActiveId] = useState<string>(PARA_QUIEN[0].id);
  const active = PARA_QUIEN.find((p) => p.id === activeId) ?? PARA_QUIEN[0];

  return (
    <section id="paraquien" className="relative py-20 md:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="kicker">Audiencia</span>
          <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-black leading-tight tracking-tight">
            ¿Para quién es adeed?
          </h2>
          <p className="mt-4 text-[var(--color-fg-muted)]">Elige tu perfil y mira cómo te ayudamos.</p>
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
              {PARA_QUIEN.map((p) => {
                const Icon = ICONS[p.icon as keyof typeof ICONS];
                const isActive = p.id === activeId;
                return (
                  <button
                    key={p.id}
                    onClick={() => setActiveId(p.id)}
                    aria-pressed={isActive}
                    className={`rounded-2xl border p-4 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[var(--color-line-strong)] bg-[rgba(170,217,249,0.08)]"
                        : "border-[var(--color-line)] bg-white/[0.025] hover:bg-white/[0.05]"
                    }`}
                  >
                    <Icon size={19} className={isActive ? "text-[var(--color-accent)]" : "text-[var(--color-lavender)]"} aria-hidden="true" />
                    <p className="mt-2.5 font-extrabold leading-tight">{p.title}</p>
                    <p className="mt-1 text-xs text-[var(--color-fg-dim)]">{p.desc}</p>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.3 }}
                className="glass-strong flex flex-col justify-center rounded-3xl p-7"
              >
                <span className="kicker w-fit">{active.title}</span>
                <p className="mt-4 text-xl font-bold leading-snug text-[var(--color-fg-muted)]">{active.message}</p>
                <a
                  href={`mailto:contacto@adeedlatam.com?subject=${encodeURIComponent(`Hola, soy parte de: ${active.title}`)}`}
                  className="btn btn-primary mt-6 w-fit"
                >
                  Cuéntanos tu caso
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
