/* Contenido centralizado de adeed (español · Colombia/Latinoamérica) */

export const SITE = {
  name: "adeed",
  legalName: "adeed AI Solutions",
  tagline: "Automatizaciones y Soluciones de Inteligencia Artificial",
  url: "https://www.adeedlatam.com",
  email: "contacto@adeedlatam.com",
  description:
    "adeed desarrolla automatizaciones y soluciones de inteligencia artificial para empresas y personas. Creamos asistentes, integraciones y flujos que ahorran tiempo, reducen errores y mejoran resultados.",
  keywords: [
    "automatización",
    "inteligencia artificial",
    "automatizaciones para empresas",
    "soluciones de IA",
    "asistentes virtuales",
    "integraciones",
    "automatización de procesos",
    "IA para negocios",
    "adeed",
  ],
  areaServed: "Latinoamérica",
  locale: "es_CO",
} as const;

export const NAV_LINKS = [
  { href: "#problema", label: "Problemas" },
  { href: "#solucion", label: "Soluciones" },
  { href: "#calculadora", label: "Calculadora ROI" },
  { href: "#funcionamiento", label: "Cómo trabajamos" },
  { href: "#demo", label: "Asistente" },
  { href: "#faq", label: "Preguntas" },
] as const;

export const HERO_ROTATING_WORDS = [
  "tu equipo",
  "tus ventas",
  "tu soporte",
  "tu operación",
  "tu tiempo",
] as const;

export const HERO_STATS = [
  { value: 24, suffix: "/7", label: "Atención y flujos siempre activos" },
  { value: 100, suffix: "%", label: "Procesos personalizados a tu operación" },
  { value: 3, prefix: "<", suffix: " días", label: "Para un primer prototipo funcional", raw: "<3" },
  { value: 0, label: "Tareas repetitivas para tu equipo" },
] as const;

export const PROBLEMA_ITEMS = [
  {
    title: "Tiempo perdido",
    desc: "Horas valiosas se van en tareas repetitivas que podrían ejecutarse solas.",
    icon: "Clock",
  },
  {
    title: "Errores manuales",
    desc: "Copiar, pegar, responder y hacer seguimiento a mano genera fallos evitables.",
    icon: "AlertTriangle",
  },
  {
    title: "Atención lenta",
    desc: "Leads, clientes y solicitudes se enfrían cuando no existe automatización.",
    icon: "MessageCircle",
  },
  {
    title: "Crecimiento limitado",
    desc: "Tu operación no escala si cada paso depende de más tiempo humano.",
    icon: "TrendingDown",
  },
] as const;

export const SERVICIOS = [
  {
    id: "automatizacion",
    icon: "Workflow",
    title: "Automatización de procesos",
    short: "Tareas repetitivas que se ejecutan solas.",
    desc: "Automatización de tareas administrativas, comerciales y operativas. Conectamos tus flujos para que los procesos rutinarios se ejecuten solos, con menos errores y sin intervención manual.",
    bullets: [
      "Flujos entre formularios, email y hojas de cálculo",
      "Automatización de cobros, facturas y seguimientos",
      "Disparadores y acciones entre tus herramientas",
    ],
    metric: "Menos horas en tareas repetitivas",
  },
  {
    id: "asistentes",
    icon: "Bot",
    title: "Asistentes virtuales con IA",
    short: "Asistentes que responden y atienden por ti.",
    desc: "Asistentes con IA para ventas, soporte y gestión interna, disponibles para tus clientes y tu equipo, aprendiendo de tu información y procesos.",
    bullets: [
      "Atención 24/7 en tu sitio, email o WhatsApp",
      "Respuestas basadas en tu propia información",
      "Calificación de leads y agendamiento de reuniones",
    ],
    metric: "Respuesta inmediata, siempre disponible",
  },
  {
    id: "integraciones",
    icon: "Plug",
    title: "Integración entre herramientas",
    short: "Tus apps hablando entre sí.",
    desc: "Integramos las plataformas que ya usas para que la información fluya sola: sin copiar datos a mano ni saltar entre pestañas.",
    bullets: [
      "Sincronización de datos entre plataformas",
      "APIs, webhooks y automatizaciones a medida",
      "Una sola fuente de verdad para tu operación",
    ],
    metric: "Datos sincronizados sin trabajo manual",
  },
  {
    id: "consultoria",
    icon: "Compass",
    title: "Consultoría y soluciones a medida",
    short: "Tu caso, diseñado para tu negocio.",
    desc: "Soluciones personalizadas para empresas, emprendedores y profesionales: diagnóstico, diseño, implementación y acompañamiento estratégico y técnico.",
    bullets: [
      "Diagnóstico de procesos y oportunidades de IA",
      "Prototipos funcionales rápidos",
      "Acompañamiento continuo y optimización",
    ],
    metric: "Estrategia + implementación real",
  },
] as const;

export const PROCESO_STEPS = [
  {
    n: "01",
    title: "Analizamos",
    short: "Entendemos tu operación.",
    desc: "Entendemos tus objetivos, procesos, cuellos de botella y herramientas actuales.",
    detail:
      "Sesión de diagnóstico: mapeamos tus flujos, identificamos qué se repite, qué falla y dónde la IA genera más valor. Sales con un mapa claro y prioridades.",
  },
  {
    n: "02",
    title: "Diseñamos",
    short: "Definimos la mejor solución.",
    desc: "Definimos la automatización o solución de IA ideal para tu caso.",
    detail:
      "Arquitectura simple y robusta: qué automatizar, con qué herramientas, qué datos usa la IA y cómo medimos el resultado. Prototipo antes que promesa.",
  },
  {
    n: "03",
    title: "Implementamos",
    short: "Ponemos el sistema en marcha.",
    desc: "Conectamos plataformas, configuramos flujos y ponemos el sistema en marcha.",
    detail:
      "Integramos tus herramientas, configuramos los flujos y el asistente, probamos con casos reales y te entregamos todo funcionando.",
  },
  {
    n: "04",
    title: "Optimizamos",
    short: "Medimos y mejoramos.",
    desc: "Medimos resultados y mejoramos continuamente para generar más impacto.",
    detail:
      "Revisamos métricas reales, ajustamos respuestas y flujos, y escalamos lo que funciona. Acompañamiento continuo, no una entrega de un solo día.",
  },
] as const;

export const ENTREGAMOS = [
  { icon: "Sparkles", text: "Automatizaciones a medida" },
  { icon: "Bot", text: "Asistentes virtuales con IA" },
  { icon: "Plug", text: "Integraciones entre herramientas" },
  { icon: "Zap", text: "Procesos más rápidos y con menos errores" },
  { icon: "Moon", text: "Flujos de atención y ventas 24/7" },
  { icon: "GraduationCap", text: "Acompañamiento estratégico y técnico" },
] as const;

export const PARA_QUIEN = [
  {
    id: "empresas",
    icon: "Building2",
    title: "Empresas",
    desc: "Quieren ahorrar tiempo y costos",
    message: "Diseñamos automatizaciones y asistentes a tu medida, conectando las herramientas que tu empresa ya usa para reducir costos y acelerar procesos.",
  },
  {
    id: "equipos",
    icon: "Users",
    title: "Equipos",
    desc: "Comerciales, operativos y administrativos",
    message: "Liberamos a tu equipo de lo repetitivo: seguimientos, reportes, respuestas y traspasos de información se ejecutan solos.",
  },
  {
    id: "emprendedores",
    icon: "Rocket",
    title: "Emprendedores",
    desc: "Profesionales independientes",
    message: "Tienes la capacidad de un equipo completo: automatiza tu atención, tus ventas y tu operación sin contratar más personas.",
  },
  {
    id: "negocios",
    icon: "TrendingUp",
    title: "Negocios",
    desc: "Quieren escalar sin fricción",
    message: "Crecemos contigo: lo que hoy funciona con una persona, mañana funciona con diez veces más volumen sin más horas humanas.",
  },
  {
    id: "personas",
    icon: "User",
    title: "Personas",
    desc: "Automatizar su trabajo diario",
    message: "También ayudamos a profesionales individuales a recuperar horas de su día automatizando tareas administrativas y repetitivas.",
  },
  {
    id: "organizaciones",
    icon: "Landmark",
    title: "Organizaciones",
    desc: "Listas para aplicar IA con impacto real",
    message: "Implementamos IA aplicada con medición de resultados, no pilotos que quedan en el papel.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "¿Qué hace exactamente adeed?",
    a: "adeed crea automatizaciones y soluciones de inteligencia artificial para empresas y personas: asistentes virtuales, integraciones entre herramientas, flujos automáticos y consultoría para aplicar IA con resultados reales.",
  },
  {
    q: "¿Necesito saber programar o tener tecnología avanzada?",
    a: "No. Nosotros nos encargamos del diseño, la implementación y el acompañamiento. Trabajamos con las herramientas que ya usas y te entregamos todo funcionando.",
  },
  {
    q: "¿Con qué herramientas se integra?",
    a: "Con las plataformas que ya usas: email, formularios, hojas de cálculo, CRM, calendarios, mensajería y más. Si tiene API, casi siempre se puede conectar. Te confirmamos qué es posible en el diagnóstico.",
  },
  {
    q: "¿Cuánto tiempo toma tener algo funcionando?",
    a: "Un primer prototipo funcional suele estar listo en días, no meses. El tiempo total depende del alcance; por eso empezamos con un diagnóstico y una primera entrega rápida.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Depende de tu caso. No vendemos humo ni paquetes cerrados sin entender tu proceso: te damos una propuesta clara después del diagnóstico. Puedes usar nuestra calculadora de ROI para estimar el valor.",
  },
  {
    q: "¿Mis datos están seguros?",
    a: "Tratamos tu información con confidencialidad y buenas prácticas de seguridad. En el diagnóstico definimos qué datos usa la solución, dónde se procesan y qué accesos tiene.",
  },
  {
    q: "¿La IA reemplaza a mi equipo?",
    a: "No vendemos reemplazo de personas. La idea es quitarles el trabajo repetitivo para que tu equipo se enfoque en lo que aporta más valor.",
  },
  {
    q: "¿Para quién es adeed?",
    a: "Empresas, equipos, emprendedores, profesionales independientes y organizaciones que quieren aplicar automatización e IA con impacto real, sin humo.",
  },
] as const;

/* Marquee de integraciones — ejemplos honestos, no logos de clientes */
export const INTEGRACIONES = [
  "Email",
  "WhatsApp",
  "Formularios web",
  "Hojas de cálculo",
  "Calendario",
  "CRM",
  "Slack",
  "Notion",
  "Bases de datos",
  "APIs propias",
  "Sitio web",
  "Facturación",
  "Soporte",
  "Ventas",
  "Documentos",
  "Automatizaciones",
] as const;

/* Respuestas de la demo conversacional (scripted, honesta) */
export const DEMO_SUGGESTIONS = [
  "¿Qué automatizaciones pueden hacer por mi negocio?",
  "¿Cómo funciona un asistente con IA?",
  "¿Con qué herramientas se integra?",
  "¿Cuánto tiempo tarda implementarlo?",
  "Quiero agendar una llamada",
] as const;

export const DEMO_BOT_NAME = "Asistente adeed (demo)";

export interface DemoResponse {
  match: RegExp;
  reply: string;
}

export const DEMO_RESPONSES: DemoResponse[] = [
  {
    match: /automatiz|tarea|proceso|repetitiv/i,
    reply:
      "Claro. Podemos automatizar tareas repetitivas como responder mensajes, capturar leads, generar reportes, sincronizar datos, hacer seguimientos y conectar tus herramientas. Empezamos con un diagnóstico de tu operación para priorizar lo de mayor impacto. ¿Qué tarea te quita más tiempo hoy?",
  },
  {
    match: /asistente|chatbot|\bia\b|inteligencia|bot/i,
    reply:
      "Un asistente con IA responde preguntas de tus clientes o tu equipo usando tu propia información, agenda reuniones, califica leads y puede disparar acciones en tus sistemas. Esta conversación es una demo: en el sitio real el asistente responde con base en tu contenido.",
  },
  {
    match: /integr|conect|herramienta|api|webhook/i,
    reply:
      "Nos integramos con las herramientas que ya usas: email, formularios, hojas de cálculo, calendarios, CRM, mensajería y más. Si tiene API o webhooks, casi siempre se puede conectar. En el diagnóstico revisamos tu stack actual.",
  },
  {
    match: /tiempo|cu[aá]nto|plazo|implement|demora|d[ií]as/i,
    reply:
      "Un primer prototipo funcional suele estar listo en días. El tiempo total depende del alcance, pero siempre empezamos con un diagnóstico rápido y una primera entrega para ver valor cuanto antes.",
  },
  {
    match: /precio|cost|cuesta|cotiz|presupuesto|plan/i,
    reply:
      "El costo depende de tu caso; no vendemos paquetes cerrados sin entender tu proceso. Te hacemos una propuesta clara después del diagnóstico. Puedes estimar el retorno con nuestra calculadora de ROI en la página. ¿Quieres que revisemos tu caso?",
  },
  {
    match: /llamada|reuni|agend|contacto|asesor|demo/i,
    reply:
      "¡Con gusto! Puedes agendar una llamada escribiendo a contacto@adeedlatam.com o usando el formulario de contacto al final de la página. Cuéntanos tu proceso, reto o idea y te mostramos cómo convertirlo en una solución real.",
  },
  {
    match: /datos|segur|privacidad|secreto/i,
    reply:
      "Tratamos tu información con confidencialidad y buenas prácticas de seguridad. En el diagnóstico definimos qué datos usa la solución, dónde se procesan y qué accesos tiene.",
  },
] as const;

export const DEMO_FALLBACK =
  "Buena pregunta. En esta demo respondo con respuestas de ejemplo; el asistente real respondería con base en la información de tu empresa. ¿Quieres saber sobre automatizaciones, asistentes, integraciones, tiempos, costos o agendar una llamada?";
