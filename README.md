# adeed — Redesign (Next.js + React)

Redesign interactivo y visualmente atractivo de la landing page de **adeed** (Automatizaciones e Inteligencia Artificial).

> La versión original estática se conserva sin cambios en `_original/`.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Motion** (framer-motion) para animaciones
- **lucide-react** para iconos
- Export **estático** (`output: 'export'`) → compatible con **GitHub Pages** + tu `CNAME`
- Tipografía **Plus Jakarta Sans** auto-hospedada (`next/font`)
- Marca y colores originales: `#151249` · `#221977` · `#aad9f9` · `#b0b0ea`
- Tus 5 imágenes `recurso*.png` se mantienen (en `public/`, raíz y `_original/`)

## Interactividad

- Navbar sticky con progreso de scroll, sección activa, menú móvil, CTA
- **Logo del navbar**: cada ~7 s se activa un barrido de escaneo con micro-glitch RGB y corchetes de enfoque; el resto del tiempo queda quieto
- **Logo grande de portada (interactivo)**: inclinación 3D siguiendo el cursor, luz radial, corchetes HUD y un barrido holográfico que revela la versión clara del logotipo al pasar el cursor
- Todo lo anterior respeta `prefers-reduced-motion`
- Hero: titular con **palabra rotativa**, flujo de automatización animado, parallax, contadores, luz que sigue el cursor
- Marquee infinito de integraciones
- **Explorador de servicios** con pestañas + tarjetas 3D (tilt)
- **Calculadora de ROI interactiva** (100% client-side, etiquetada como estimación ilustrativa, con metodología)
- **Timeline de 4 pasos** clicable, con un visual interactivo propio por paso:
  - **Analizamos**: lupa que sigue el puntero y amplía 1,8× el diagnóstico (texto y barras)
  - **Diseñamos**: papel cuadriculado + lápiz; mantén pulsado y dibuja sobre el boceto, con botón para borrar
  - **Implementamos**: hub de integración con nodos que entran, conexiones animadas, engranajes y barra “Sistema en marcha”
  - **Optimizamos**: cubo tipo Rubik en 3D que se ensambla, resuelve los colores y gira
  - Los cuatro respetan `prefers-reduced-motion`
- **Asistente adeed** Coming soon: en desarrollo, no mostramos demo falsa; aviso por email cuando esté listo
- **FAQ acordeón**
- **Formulario de contacto** con validación → arma `mailto` (sin backend; no almacena datos)
- Reveal al hacer scroll, botón volver arriba, `prefers-reduced-motion`, accesibilidad (Lighthouse 100/100/100)
- SEO: metadata original + Open Graph + Twitter + JSON-LD (ProfessionalService + FAQPage) + sitemap + robots

## Requisitos

- Node.js 20+

## Ejecutar en local

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Build de producción (export estático)

```bash
npm run build      # genera ./out
```

Sirve `./out` con cualquier servidor estático. En GitHub Pages se conserva `CNAME` (se copia a `out/`).
Deploy sugerido: carpeta `out` como fuente, o un workflow de GitHub Pages.

### Scripts

| Script | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build + export estático a `out/` |
| `npm run start` | Sirve la build (modo servidor) |

## Estructura

```
app/
  layout.tsx          # fuente, metadata, JSON-LD, providers, landmarks
  page.tsx            # secciones
  globals.css         # sistema visual (tokens Tailwind v4 + utilidades)
  robots.ts / sitemap.ts
  lib/content.ts      # contenido centralizado (textos, FAQ, servicios, demo)
  components/         # Navbar, Hero, secciones, interactivos…
public/               # recurso1-5.png + CNAME
_original/            # versión original intacta
CNAME                 # www.adeedlatam.com
```

## Notas honestas

- El **chat de demo** usa respuestas de ejemplo (no IA real en esta vista previa) y no envía tus datos.
- La **calculadora de ROI** es una estimación ilustrativa con fórmula visible, no una garantía.
- El **formulario de contacto** no tiene backend: abre tu cliente de correo con el mensaje listo.
- No se inventan testimonios, logos de clientes ni métricas. Los ejemplos de integraciones son categorías, no logos de terceros.
