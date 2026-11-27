"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/app/lib/content";
import Reveal from "@/app/components/Reveal";

export default function FaqSection() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq" className="relative py-20 md:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-line-strong)] to-transparent" aria-hidden="true" />

      <div className="container-page max-w-4xl">
        <Reveal className="text-center">
          <span className="kicker">Preguntas frecuentes</span>
          <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-black leading-tight tracking-tight">
            Todo lo que necesitas saber
          </h2>
        </Reveal>

        <Reveal delay={120} className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen ? "border-[var(--color-line-strong)] bg-[rgba(170,217,249,0.05)]" : "border-[var(--color-line)] bg-white/[0.025]"
                }`}
              >
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    id={`faq-question-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-bold leading-snug">{item.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--color-line)] bg-white/5 text-[var(--color-accent)]"
                    >
                      <Plus size={16} aria-hidden="true" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      role="region"
                      aria-labelledby={`faq-question-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                      <p className="px-5 pb-5 leading-relaxed text-[var(--color-fg-muted)]">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
