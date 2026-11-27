import Image from "next/image";
import { SITE } from "@/app/lib/content";

const year = 2026;

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-line)] bg-[rgba(0,0,0,0.18)] py-12">
      <div className="container-page">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative h-9 w-9 overflow-hidden rounded-xl ring-1 ring-[var(--color-line)]">
                <Image src="/recurso1.png" alt="" fill sizes="36px" className="object-contain p-1" />
              </span>
              <span className="text-lg font-black tracking-tight">{SITE.name}</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--color-fg-dim)]">
              {SITE.tagline} para empresas y personas. Soluciones reales, sin humo.
            </p>
            <p className="mt-3 text-xs text-[var(--color-fg-dim)]">
              © {year} {SITE.legalName}. {SITE.areaServed}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:gap-14">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-fg-dim)]">Sitio</p>
              <ul className="space-y-2 text-sm text-[var(--color-fg-muted)]">
                <li><a href="#problema" className="transition-colors hover:text-[var(--color-accent)]">Problemas</a></li>
                <li><a href="#solucion" className="transition-colors hover:text-[var(--color-accent)]">Soluciones</a></li>
                <li><a href="#calculadora" className="transition-colors hover:text-[var(--color-accent)]">Calculadora ROI</a></li>
                <li><a href="#funcionamiento" className="transition-colors hover:text-[var(--color-accent)]">Cómo trabajamos</a></li>
                <li><a href="#demo" className="transition-colors hover:text-[var(--color-accent)]">Asistente</a></li>
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-fg-dim)]">Más</p>
              <ul className="space-y-2 text-sm text-[var(--color-fg-muted)]">
                <li><a href="#entregamos" className="transition-colors hover:text-[var(--color-accent)]">Entregables</a></li>
                <li><a href="#paraquien" className="transition-colors hover:text-[var(--color-accent)]">Para quién</a></li>
                <li><a href="#faq" className="transition-colors hover:text-[var(--color-accent)]">Preguntas</a></li>
                <li><a href="#cta-final" className="transition-colors hover:text-[var(--color-accent)]">Contacto</a></li>
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-fg-dim)]">Contacto</p>
              <ul className="space-y-2 text-sm text-[var(--color-fg-muted)]">
                <li><a href={`mailto:${SITE.email}`} className="transition-colors hover:text-[var(--color-accent)]">{SITE.email}</a></li>
                <li className="text-[var(--color-fg-dim)]">{SITE.areaServed}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-line)] pt-6 text-xs text-[var(--color-fg-dim)] sm:flex-row">
          <span>Hecho con automatización e inteligencia artificial aplicada.</span>
          <div className="flex gap-5">
            <a href="#" className="transition-colors hover:text-[var(--color-accent)]">Aviso de privacidad</a>
            <a href="#" className="transition-colors hover:text-[var(--color-accent)]">Términos de servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
