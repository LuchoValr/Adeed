"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { NAV_LINKS, SITE } from "@/app/lib/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Sección activa */
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* Bloquear scroll con menú móvil abierto */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const openMail = () => {
    const subject = encodeURIComponent("Interés en automatización e inteligencia artificial");
    const body = encodeURIComponent(
      `Hola equipo de ${SITE.name}, me gustaría conocer sus soluciones de automatización e inteligencia artificial.`
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-b border-[var(--color-line)] bg-[rgba(8,7,26,0.82)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Principal" className="container-page flex h-16 items-center justify-between md:h-20">
        <button onClick={scrollToTop} className="group flex items-center gap-2.5" aria-label={`${SITE.name} — inicio`}>
          <span className="logo-mark relative block h-10 w-10 transition-transform duration-300 group-hover:scale-105">
            <Image src="/recurso1.png" alt="" fill sizes="40px" className="logo-img object-contain" priority />
            <span aria-hidden="true" className="logo-scan-box">
              <span className="logo-scan" />
              <span className="logo-scanline" />
            </span>
            <svg aria-hidden="true" className="logo-brackets" viewBox="0 0 44 44" focusable="false">
              <path d="M3 13V3h10" />
              <path d="M31 3h10v10" />
              <path d="M41 31v10H31" />
              <path d="M13 41H3V31" />
            </svg>
          </span>
          <span className="text-xl font-black tracking-tight">{SITE.name}</span>
        </button>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative text-sm font-semibold transition-colors hover:text-[var(--color-accent)] ${
                  active === link.href.slice(1) ? "text-[var(--color-accent)]" : "text-[var(--color-fg-muted)]"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-[var(--color-accent)] transition-all duration-300 ${
                    active === link.href.slice(1) ? "w-full" : "w-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button onClick={openMail} className="btn btn-primary hidden md:inline-flex">
            Agenda una llamada
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--color-line)] bg-white/5 md:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? (
                <>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Menú móvil */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-[var(--color-line)] bg-[rgba(8,7,26,0.96)] backdrop-blur-xl transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="container-page flex flex-col gap-1 py-4">
          {NAV_LINKS.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3 py-3 font-semibold text-[var(--color-fg-muted)] transition-colors hover:bg-white/5 hover:text-[var(--color-accent)]"
                style={{ transitionDelay: menuOpen ? `${i * 30}ms` : "0ms" }}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <button onClick={() => { setMenuOpen(false); openMail(); }} className="btn btn-primary w-full">
              Agenda una llamada
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
