import { Sparkles, Bot, Plug, Zap, Moon, GraduationCap, Check } from "lucide-react";
import { ENTREGAMOS } from "@/app/lib/content";
import Reveal from "@/app/components/Reveal";

const ICONS = { Sparkles, Bot, Plug, Zap, Moon, GraduationCap } as const;

export default function EntregamosSection() {
  return (
    <section id="entregamos" className="relative isolate overflow-hidden py-20 md:py-28">
      {/* Fondo borroso con recurso4 (como el original) */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/recurso4.png" alt="" className="h-full w-full scale-110 object-cover opacity-[0.14] blur-[10px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-ink-900)] via-[rgba(10,8,36,0.85)] to-[var(--color-ink-900)]" />
      </div>

      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="kicker">Entregables</span>
          <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-black leading-tight tracking-tight">
            Qué obtienes con adeed
          </h2>
          <p className="mt-4 text-[var(--color-fg-muted)]">Soluciones útiles, accionables y enfocadas en resultados reales.</p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ENTREGAMOS.map((item, i) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS];
            return (
              <Reveal key={item.text} delay={i * 70}>
                <div className="glass flex h-full items-center gap-4 rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--color-line-strong)] bg-[rgba(170,217,249,0.10)] text-[var(--color-accent)]">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="font-bold leading-snug">{item.text}</span>
                  <Check size={16} className="ml-auto shrink-0 text-[var(--color-lavender)]" aria-hidden="true" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
