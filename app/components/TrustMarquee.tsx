import { INTEGRACIONES } from "@/app/lib/content";

export default function TrustMarquee() {
  const items = [...INTEGRACIONES, ...INTEGRACIONES];

  return (
    <section aria-label="Integraciones" className="border-y border-[var(--color-line)] bg-[rgba(255,255,255,0.02)] py-8">
      <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-fg-dim)]">
        Conectamos tu operación — integraciones a medida con las herramientas que ya usas
      </p>
      <div className="marquee">
        <div className="marquee-track">
          {items.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--color-line)] bg-[rgba(255,255,255,0.03)] px-5 py-2.5 text-sm font-semibold text-[var(--color-fg-muted)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
