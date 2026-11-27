import { Clock, AlertTriangle, MessageCircle, TrendingDown } from "lucide-react";
import { PROBLEMA_ITEMS } from "@/app/lib/content";
import Reveal from "@/app/components/Reveal";
import Spotlight from "@/app/components/Spotlight";

const ICONS = { Clock, AlertTriangle, MessageCircle, TrendingDown } as const;

export default function ProblemaSection() {
  return (
    <section id="problema" className="relative py-20 md:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="kicker">El problema</span>
          <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-black leading-tight tracking-tight">
            ¿Tu trabajo todavía depende de procesos manuales?
          </h2>
          <p className="mt-4 text-lg text-[var(--color-fg-muted)]">
            Muchas empresas y profesionales pierden tiempo, dinero y oportunidades por operar con tareas repetitivas y
            herramientas desconectadas.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMA_ITEMS.map((item, i) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS];
            return (
              <Reveal key={item.title} delay={i * 90}>
                <Spotlight className="h-full p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-[var(--color-line)] bg-[rgba(170,217,249,0.08)] text-[var(--color-accent)]">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-muted)]">{item.desc}</p>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
