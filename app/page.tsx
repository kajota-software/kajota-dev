import Areas from "@/components/Areas";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Fit from "@/components/Fit";
import Footer from "@/components/Footer";
import FormSection from "@/components/FormSection";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MobileCta from "@/components/MobileCta";
import Plan from "@/components/Plan";
import Problem from "@/components/Problem";
import Projects from "@/components/Projects";
import RevealObserver from "@/components/RevealObserver";
import Stakes from "@/components/Stakes";
import Transformation from "@/components/Transformation";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Problem />
        <Stakes />
        <Projects />
        <Plan />
        <Areas />
        <Transformation />
        <Fit />
        <Faq />
        <FormSection />
        <FinalCta />
      </main>
      <Footer />
      <MobileCta />
      <RevealObserver />
    </>
  );
}
