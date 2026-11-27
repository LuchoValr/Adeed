"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { HERO_ROTATING_WORDS, HERO_STATS, SITE } from "@/app/lib/content";
import RotatingWord from "@/app/components/RotatingWord";
import AutomationFlow from "@/app/components/AutomationFlow";
import BrandLogoCard from "@/app/components/BrandLogoCard";
import Counter from "@/app/components/Counter";

const openMail = () => {
  const subject = encodeURIComponent("Interés en automatización e inteligencia artificial");
  const body = encodeURIComponent(
    `Hola equipo de ${SITE.name}, me gustaría conocer sus soluciones de automatización e inteligencia artificial.`
  );
  window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
};

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export default function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, reduced ? 1 : 0.25]);

  /* Luz que sigue el cursor */
  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const glow = glowRef.current;
    if (!section || !glow) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        glow.style.transform = `translate3d(${e.clientX - rect.left - 280}px, ${e.clientY - rect.top - 280}px, 0)`;
        raf = 0;
      });
    };
    section.addEventListener("mousemove", onMove);
    return () => {
      section.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const fadeUp = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] as const },
        };

  return (
    <section ref={sectionRef} className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16">
      {/* Fondos */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(170,217,249,0.16),transparent_60%)]" />
      <div aria-hidden="true" className="orb orb-a -z-10 h-[28rem] w-[28rem] -left-32 top-24 bg-[rgba(176,176,234,0.45)]" />
      <div aria-hidden="true" className="orb orb-b -z-10 h-[24rem] w-[24rem] -right-24 bottom-0 bg-[rgba(170,217,249,0.4)]" />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 h-[560px] w-[560px] rounded-full opacity-40 transition-transform duration-150"
        style={{ background: "radial-gradient(circle, rgba(170,217,249,0.22), transparent 70%)" }}
      />

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container-page w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          {/* Contenido */}
          <div className="text-center lg:text-left">
            <motion.div {...fadeUp(0)} className="flex justify-center lg:justify-start">
              <span className="kicker">
                <Sparkles size={13} aria-hidden="true" />
                Automatización e Inteligencia Artificial Aplicada
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="mt-6 text-[clamp(2.4rem,5.4vw,4.2rem)] font-black leading-[1.04] tracking-tight"
            >
              Automatiza tareas y escala resultados con inteligencia artificial{" "}
              <span className="block lg:inline">
                para <RotatingWord words={HERO_ROTATING_WORDS} />
              </span>
            </motion.h1>

            <motion.p {...fadeUp(0.16)} className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-fg-muted)] lg:mx-0">
              En {SITE.name} creamos automatizaciones y soluciones de IA para empresas y personas: asistentes,
              integraciones y flujos que ahorran tiempo, reducen errores y multiplican tu capacidad operativa.
            </motion.p>

            <motion.div {...fadeUp(0.24)} className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <button onClick={openMail} className="btn btn-primary btn-xl">
                Solicitar asesoría
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <button onClick={() => scrollTo("solucion")} className="btn btn-ghost btn-xl">
                Ver soluciones
              </button>
              <button onClick={() => scrollTo("demo")} className="btn btn-ghost btn-xl">
                <Sparkles size={16} aria-hidden="true" />
                Asistente: próximamente
              </button>
            </motion.div>

            {/* Prueba social honesta: sin logos de clientes inventados */}
            <motion.p {...fadeUp(0.32)} className="mt-5 text-sm text-[var(--color-fg-dim)]">
              Sin humo · Prototipo funcional rápido · Latinoamérica
            </motion.p>
          </div>

          {/* Visual */}
          <motion.div {...fadeUp(0.18)} className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_50%_50%,rgba(170,217,249,0.18),transparent_70%)] blur-2xl" aria-hidden="true" />
            <AutomationFlow />
            {/* Logo de marca interactivo */}
            <BrandLogoCard />
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div {...fadeUp(0.4)} className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="glass rounded-2xl px-5 py-4 text-center lg:text-left">
              <div className="text-2xl font-black tracking-tight text-[var(--color-accent)] sm:text-3xl">
                <Counter value={stat.value} prefix={"prefix" in stat ? stat.prefix : ""} suffix={"suffix" in stat ? stat.suffix : ""} raw={"raw" in stat ? stat.raw : undefined} />
              </div>
              <p className="mt-1 text-xs font-semibold leading-snug text-[var(--color-fg-dim)] sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[var(--color-fg-dim)] sm:flex"
        animate={reduced ? {} : { opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Explora</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
