import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FAQ_ITEMS, SITE } from "@/app/lib/content";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import ScrollProgress from "@/app/components/ScrollProgress";
import CursorBlur from "@/app/components/CursorBlur";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.legalName }],
  creator: SITE.legalName,
  applicationName: SITE.name,
  alternates: { canonical: SITE.url },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/recurso3.png", type: "image/png" }],
    apple: [{ url: "/recurso3.png", type: "image/png" }],
    shortcut: "/recurso3.png",
  },
  other: {
    "geo.region": "CO",
    "geo.placename": "Colombia",
    language: "es-CO",
  },
  openGraph: {
    type: "website",
    title: `${SITE.name} | Automatizaciones e Inteligencia Artificial`,
    description:
      "Automatizaciones y soluciones de IA para empresas y personas. Diseñamos sistemas que ahorran tiempo, optimizan procesos y escalan resultados.",
    url: SITE.url,
    siteName: SITE.name,
    locale: SITE.locale,
    images: [{ url: "/recurso5.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Automatizaciones y Soluciones de IA`,
    description:
      "Creamos automatizaciones, asistentes e integraciones con inteligencia artificial para empresas y personas.",
    images: ["/recurso5.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#151249",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: SITE.name,
      url: SITE.url,
      description: `${SITE.name} crea automatizaciones y soluciones de inteligencia artificial para empresas y personas, incluyendo asistentes, integraciones y flujos de trabajo personalizados.`,
      image: `${SITE.url}/recurso5.png`,
      areaServed: SITE.areaServed,
      serviceType: [
        "Automatización de procesos",
        "Soluciones de inteligencia artificial",
        "Asistentes virtuales con IA",
        "Integración de herramientas",
      ],
      provider: { "@type": "Organization", name: SITE.legalName, url: SITE.url },
      email: SITE.email,
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${jakarta.variable} dark`}>
      <body className="flex min-h-screen flex-col antialiased">
        <a href="#main" className="skip-link">
          Saltar al contenido
        </a>

        {/* Fondo global */}
        <div aria-hidden="true" className="bg-canvas" />
        <div aria-hidden="true" className="bg-grid" />

        <ScrollProgress />
        <CursorBlur />
        <Navbar />

        <main id="main" className="flex-1">
          {children}
        </main>

        <Footer />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
