import { SITE } from "@/app/lib/content";
import ContactForm from "@/app/components/ContactForm";
import Reveal from "@/app/components/Reveal";

export default function CtaSection() {
  return (
    <section id="cta-final" className="relative py-20 md:py-28">
      {/* Banda diferenciadora */}
      <div className="container-page mb-16">
        <Reveal className="relative overflow-hidden rounded-3xl border border-[var(--color-line-strong)] bg-gradient-to-br from-[rgba(34,25,119,0.55)] via-[rgba(170,217,249,0.07)] to-[rgba(109,94,252,0.16)] px-6 py-14 text-center md:px-12">
          <div aria-hidden="true" className="orb orb-a -left-24 -top-24 h-72 w-72 bg-[rgba(170,217,249,0.3)]" />
          <div aria-hidden="true" className="orb orb-b -bottom-24 -right-20 h-72 w-72 bg-[rgba(176,176,234,0.28)]" />
          <div className="relative mx-auto max-w-3xl">
            <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-black leading-tight tracking-tight">
              No vendemos humo. <br className="hidden sm:block" /> Creamos sistemas que trabajan por ti.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[var(--color-fg-muted)]">
              En {SITE.name} la inteligencia artificial no es una moda.{" "}
              <strong className="text-[var(--color-fg)]">
                Es una herramienta concreta para automatizar, asistir y hacer crecer tu operación.
              </strong>
            </p>
            <span className="mt-6 inline-block rounded-xl bg-[rgba(170,217,249,0.92)] px-5 py-2.5 font-black text-[var(--color-primary)] shadow-[0_20px_50px_rgba(170,217,249,0.25)]">
              IA aplicada con resultados
            </span>
          </div>
        </Reveal>
      </div>

      {/* CTA + formulario */}
      <div className="container-page max-w-5xl">
        <Reveal>
          <div className="glass-strong grid gap-8 rounded-3xl p-7 md:p-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="kicker">Contacto</span>
              <h2 className="mt-5 text-[clamp(1.8rem,3.4vw,2.8rem)] font-black leading-tight tracking-tight">
                Empieza a automatizar hoy
              </h2>
              <p className="mt-4 leading-relaxed text-[var(--color-fg-muted)]">
                Cuéntanos tu proceso, reto o idea y te mostraremos cómo convertirlo en una solución real con
                inteligencia artificial.
              </p>

              <div className="mt-7">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-fg-dim)]">Contacto directo</p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-2 block text-lg font-black text-[var(--color-accent)] underline decoration-[rgba(176,176,234,0.5)] underline-offset-[8px] transition-colors hover:text-[var(--color-fg)]"
                >
                  {SITE.email}
                </a>
              </div>

              <ul className="mt-6 space-y-2 text-sm text-[var(--color-fg-dim)]">
                <li>✓ Diagnóstico sin compromiso</li>
                <li>✓ Prototipo funcional rápido</li>
                <li>✓ Sin humo, con resultados medibles</li>
              </ul>
            </div>

            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
