"use client";

import { useState } from "react";
import { CheckCircle2, Send, Info } from "lucide-react";
import { SITE } from "@/app/lib/content";

interface FormState {
  nombre: string;
  email: string;
  empresa: string;
  mensaje: string;
}

const EMPTY: FormState = { nombre: "", email: "", empresa: "", mensaje: "" };

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.nombre.trim().length < 2) next.nombre = "Escribe tu nombre.";
    if (!emailRe.test(form.email.trim())) next.email = "Escribe un correo válido.";
    if (form.mensaje.trim().length < 5) next.mensaje = "Cuéntanos brevemente tu proceso o reto.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const body =
      `Nombre: ${form.nombre}\n` +
      `Correo: ${form.email}\n` +
      `Empresa: ${form.empresa || "—"}\n\n` +
      `Mensaje:\n${form.mensaje}\n`;

    window.location.href =
      `mailto:${SITE.email}?subject=${encodeURIComponent(`Nuevo contacto desde la web: ${form.nombre}`)}&body=${encodeURIComponent(body)}`;

    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.07] p-8 text-center" role="status">
        <CheckCircle2 size={40} className="mx-auto text-emerald-400" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-extrabold">¡Listo! Abrimos tu correo</h3>
        <p className="mt-2 leading-relaxed text-[var(--color-fg-muted)]">
          Preparamos el mensaje para <strong className="text-[var(--color-fg)]">{SITE.email}</strong>. Presiona
          «enviar» en tu cliente de correo para completarlo.
        </p>
        <button onClick={() => { setSent(false); setForm(EMPTY); }} className="btn btn-ghost mt-5">
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-label="Formulario de contacto">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-nombre" className="mb-1.5 block text-sm font-bold">Nombre <span className="text-[var(--color-accent)]">*</span></label>
          <input
            id="cf-nombre"
            className="field"
            placeholder="Tu nombre"
            value={form.nombre}
            onChange={set("nombre")}
            aria-invalid={!!errors.nombre}
            aria-describedby={errors.nombre ? "cf-nombre-err" : undefined}
            autoComplete="name"
          />
          {errors.nombre && <p id="cf-nombre-err" className="mt-1 text-xs font-semibold text-red-300">{errors.nombre}</p>}
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-sm font-bold">Correo <span className="text-[var(--color-accent)]">*</span></label>
          <input
            id="cf-email"
            type="email"
            className="field"
            placeholder="tu@correo.com"
            value={form.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "cf-email-err" : undefined}
            autoComplete="email"
          />
          {errors.email && <p id="cf-email-err" className="mt-1 text-xs font-semibold text-red-300">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="cf-empresa" className="mb-1.5 block text-sm font-bold">Empresa <span className="text-[var(--color-fg-dim)]">(opcional)</span></label>
        <input
          id="cf-empresa"
          className="field"
          placeholder="Nombre de tu empresa"
          value={form.empresa}
          onChange={set("empresa")}
          autoComplete="organization"
        />
      </div>

      <div>
        <label htmlFor="cf-mensaje" className="mb-1.5 block text-sm font-bold">¿Qué quieres automatizar? <span className="text-[var(--color-accent)]">*</span></label>
        <textarea
          id="cf-mensaje"
          className="field min-h-28 resize-y"
          placeholder="Cuéntanos tu proceso, reto o idea…"
          value={form.mensaje}
          onChange={set("mensaje")}
          aria-invalid={!!errors.mensaje}
          aria-describedby={errors.mensaje ? "cf-mensaje-err" : undefined}
          maxLength={1000}
        />
        {errors.mensaje && <p id="cf-mensaje-err" className="mt-1 text-xs font-semibold text-red-300">{errors.mensaje}</p>}
      </div>

      <button type="submit" className="btn btn-primary btn-xl w-full">
        <Send size={17} aria-hidden="true" />
        Enviar mensaje
      </button>

      <p className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-fg-dim)]">
        <Info size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
        Sitio estático sin backend: al enviar, se abre tu cliente de correo con el mensaje listo para
        {" "}<strong className="text-[var(--color-fg-muted)]">{SITE.email}</strong>. No almacenamos tus datos.
      </p>
    </form>
  );
}
