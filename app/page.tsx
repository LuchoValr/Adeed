import Hero from "@/app/components/Hero";
import TrustMarquee from "@/app/components/TrustMarquee";
import ProblemaSection from "@/app/components/ProblemaSection";
import SolucionesSection from "@/app/components/SolucionesSection";
import RoiCalculator from "@/app/components/RoiCalculator";
import ProcesoSection from "@/app/components/ProcesoSection";
import AsistenteSection from "@/app/components/AsistenteSection";
import EntregamosSection from "@/app/components/EntregamosSection";
import ParaQuienSection from "@/app/components/ParaQuienSection";
import FaqSection from "@/app/components/FaqSection";
import CtaSection from "@/app/components/CtaSection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <ProblemaSection />
      <SolucionesSection />
      <RoiCalculator />
      <ProcesoSection />
      <AsistenteSection />
      <EntregamosSection />
      <ParaQuienSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
