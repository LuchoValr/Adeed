"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Clock, Wallet, TrendingUp, Users, Info, ArrowRight } from "lucide-react";
import { SITE } from "@/app/lib/content";
import Reveal from "@/app/components/Reveal";

const fmtCOP = (n: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(Math.round(n));

const fmtNum = (n: number) => new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 }).format(n);

interface SliderRowProps {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  prefix?: string;
  onChange: (v: number) => void;
}

function SliderRow({ id, label, hint, icon, value, min, max, step, suffix = "", prefix = "", onChange }: SliderRowProps) {
  const fill = `${((value - min) / (max - min)) * 100}%`;
  return (
    <div className="rounded-2xl border border-[var(--color-line)] bg-white/[0.03] p-5">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="flex items-center gap-2.5 text-sm font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--color-line)] bg-[rgba(170,217,249,0.08)] text-[var(--color-accent)]">
            {icon}
          </span>
          {label}
        </label>
        <output htmlFor={id} className="rounded-lg border border-[var(--color-line-strong)] bg-[rgba(170,217,249,0.08)] px-2.5 py-1 font-mono text-sm font-bold text-[var(--color-accent)]">
          {prefix}{fmtNum(value)}{suffix}
        </output>
      </div>
      <p className="mt-1.5 text-xs text-[var(--color-fg-dim)]">{hint}</p>
      <input
        id={id}
        type="range"
        className="slider mt-4"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ "--fill": fill } as React.CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="mt-1.5 flex justify-between text-[10px] font-semibold text-[var(--color-fg-dim)]">
        <span>{prefix}{min}{suffix}</span>
        <span>{prefix}{max}{suffix}</span>
      </div>
    </div>
  );
}

export default function RoiCalculator() {
  const [personas, setPersonas] = useState(5);
  const [horasSemana, setHorasSemana] = useState(6);
  const [costoHora, setCostoHora] = useState(15000);
  const [automatizable, setAutomatizable] = useState(60);

  const result = useMemo(() => {
    const pct = automatizable / 100;
    const weeklySaved = personas * horasSemana * pct;
    const hoursYear = weeklySaved * 52;
    const monthly = weeklySaved * (52 / 12) * costoHora;
    const annual = weeklySaved * 52 * costoHora;
    const totalWeeklyCost = personas * horasSemana * costoHora;
    return {
      weeklySaved,
      hoursYear,
      monthly,
      annual,
      pctRecovered: totalWeeklyCost > 0 ? Math.min((weeklySaved * costoHora) / totalWeeklyCost, 1) : 0,
    };
  }, [personas, horasSemana, costoHora, automatizable]);

  const openMailWithResults = () => {
    const body = encodeURIComponent(
      `Hola equipo de ${SITE.name}, usé la calculadora de ROI.\n\n` +
        `Personas: ${personas}\nHoras repetitivas/semana por persona: ${horasSemana}\nCosto hora: ${fmtCOP(costoHora)}\n% automatizable: ${automatizable}%\n\n` +
        `Estimación ilustrativa:\n- Horas recuperadas/semana: ${fmtNum(result.weeklySaved)}\n- Horas recuperadas/año: ${fmtNum(result.hoursYear)}\n- Ahorro estimado/año: ${fmtCOP(result.annual)}\n\nQuiero revisar mi caso real.`
    );
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Mi estimación de ROI con adeed")}&body=${body}`;
  };

  return (
    <section id="calculadora" className="relative py-20 md:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="kicker">Calculadora interactiva</span>
          <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-black leading-tight tracking-tight">
            ¿Cuánto tiempo y dinero podrías <span className="text-gradient">recuperar</span>?
          </h2>
          <p className="mt-4 text-lg text-[var(--color-fg-muted)]">
            Mueve los controles con tus números y mira la estimación en tiempo real. Todo se calcula en tu navegador.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <div className="glass-strong grid gap-6 rounded-3xl p-6 md:p-8 lg:grid-cols-[1.1fr_1fr]">
            {/* Controles */}
            <div className="space-y-4">
              <SliderRow
                id="roi-personas"
                label="Personas que hacen tareas repetitivas"
                hint="Cuántas personas de tu equipo dedican tiempo a tareas repetibles."
                icon={<Users size={16} aria-hidden="true" />}
                value={personas}
                min={1}
                max={50}
                step={1}
                onChange={setPersonas}
              />
              <SliderRow
                id="roi-horas"
                label="Horas repetitivas por semana (por persona)"
                hint="Horas semanales que cada persona gasta en tareas que se podrían automatizar."
                icon={<Clock size={16} aria-hidden="true" />}
                value={horasSemana}
                min={1}
                max={30}
                step={0.5}
                suffix=" h"
                onChange={setHorasSemana}
              />
              <SliderRow
                id="roi-costo"
                label="Costo promedio por hora"
                hint="Salario + cargas aproximadas por hora trabajada."
                icon={<Wallet size={16} aria-hidden="true" />}
                value={costoHora}
                min={2000}
                max={150000}
                step={1000}
                prefix="$"
                onChange={setCostoHora}
              />
              <SliderRow
                id="roi-pct"
                label="% de tareas que se pueden automatizar"
                hint="De forma conservadora, muchas operaciones automatizan entre 40% y 70%."
                icon={<TrendingUp size={16} aria-hidden="true" />}
                value={automatizable}
                min={5}
                max={95}
                step={5}
                suffix="%"
                onChange={setAutomatizable}
              />
            </div>

            {/* Resultados */}
            <div className="flex flex-col rounded-2xl border border-[var(--color-line-strong)] bg-[rgba(10,8,36,0.55)] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-fg-dim)]">Ahorro estimado</p>

              <div className="mt-3">
                <motion.p
                  key={Math.round(result.annual)}
                  initial={{ opacity: 0.5, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl font-black tracking-tight text-gradient sm:text-5xl"
                >
                  {fmtCOP(result.annual)}
                </motion.p>
                <p className="mt-1 text-sm font-semibold text-[var(--color-fg-muted)]">al año</p>
              </div>

              {/* Barra de recuperación */}
              <div className="mt-5">
                <div className="mb-1.5 flex justify-between text-xs font-semibold text-[var(--color-fg-dim)]">
                  <span>Costo actual en tareas repetitivas</span>
                  <span>{Math.round(result.pctRecovered * 100)}% recuperado</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-lavender)]"
                    initial={false}
                    animate={{ width: `${result.pctRecovered * 100}%` }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  />
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[var(--color-line)] bg-white/[0.03] p-3.5">
                  <dt className="text-xs font-semibold text-[var(--color-fg-dim)]">Horas recuperadas / semana</dt>
                  <dd className="mt-1 text-xl font-black text-[var(--color-fg)]">{fmtNum(result.weeklySaved)} h</dd>
                </div>
                <div className="rounded-xl border border-[var(--color-line)] bg-white/[0.03] p-3.5">
                  <dt className="text-xs font-semibold text-[var(--color-fg-dim)]">Horas recuperadas / año</dt>
                  <dd className="mt-1 text-xl font-black text-[var(--color-fg)]">{fmtNum(result.hoursYear)} h</dd>
                </div>
                <div className="rounded-xl border border-[var(--color-line)] bg-white/[0.03] p-3.5">
                  <dt className="text-xs font-semibold text-[var(--color-fg-dim)]">Ahorro estimado / mes</dt>
                  <dd className="mt-1 text-xl font-black text-[var(--color-accent)]">{fmtCOP(result.monthly)}</dd>
                </div>
                <div className="rounded-xl border border-[var(--color-line)] bg-white/[0.03] p-3.5">
                  <dt className="text-xs font-semibold text-[var(--color-fg-dim)]">Ahorro estimado / año</dt>
                  <dd className="mt-1 text-xl font-black text-[var(--color-accent)]">{fmtCOP(result.annual)}</dd>
                </div>
              </dl>

              <button onClick={openMailWithResults} className="btn btn-primary mt-5 w-full">
                Revisar mi caso real con adeed
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              {/* Metodología honesta */}
              <details className="mt-4 rounded-xl border border-[var(--color-line)] bg-white/[0.02] p-3.5 text-xs text-[var(--color-fg-dim)]">
                <summary className="flex cursor-pointer items-center gap-2 font-bold text-[var(--color-fg-muted)]">
                  <Info size={13} aria-hidden="true" /> Cómo se calcula y sus límites
                </summary>
                <p className="mt-2 leading-relaxed">
                  <strong className="text-[var(--color-fg-muted)]">Horas recuperadas/semana</strong> = personas × horas
                  repetitivas/semana × % automatizable. <strong className="text-[var(--color-fg-muted)]">Ahorro</strong> =
                  horas recuperadas × costo por hora (mes = semanas × 52 ÷ 12; año = semanas × 52). Es una{" "}
                  <strong className="text-[var(--color-fg-muted)]">estimación ilustrativa</strong>, no una garantía:
                  no incluye costos de implementación, calidad, revisión humana ni ingresos adicionales. Los números
                  reales se validan en un diagnóstico con tu operación.
                </p>
              </details>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
