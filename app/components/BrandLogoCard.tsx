"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import TiltCard from "@/app/components/TiltCard";

/**
 * Logo grande de la portada.
 * Interactivo: inclinación 3D siguiendo el cursor, brillo que acompaña
 * al puntero, corchetes HUD y un barrido holográfico que revela la
 * versión clara del logotipo al pasar el cursor.
 */
export default function BrandLogoCard() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="mt-4"
      animate={reduced ? undefined : { y: [0, -6, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <TiltCard
        className="brand-card glass relative flex items-center justify-center rounded-2xl p-4"
        maxTilt={8}
      >
        <div className="brand-stage relative w-[min(420px,80%)]">
          <Image
            src="/recurso2.png"
            alt="Logotipo de adeed"
            width={640}
            height={640}
            priority
            sizes="(max-width: 1024px) 90vw, 560px"
            className="brand-logo h-auto w-full object-contain"
          />

          {/* Versión clara del logo, revelada por el barrido */}
          <span className="brand-holo pointer-events-none absolute inset-0" aria-hidden="true">
            <Image
              src="/recurso1.png"
              alt=""
              fill
              sizes="(max-width: 1024px) 90vw, 560px"
              loading="eager"
              className="object-contain"
            />
          </span>
        </div>

        {/* Luz que sigue al cursor */}
        <span className="brand-glare pointer-events-none absolute inset-0" aria-hidden="true" />

        {/* Corchetes de enfoque */}
        <span className="brand-hud pointer-events-none absolute inset-0" aria-hidden="true">
          <span className="brand-corner brand-corner-tl" />
          <span className="brand-corner brand-corner-tr" />
          <span className="brand-corner brand-corner-br" />
          <span className="brand-corner brand-corner-bl" />
        </span>
      </TiltCard>
    </motion.div>
  );
}
