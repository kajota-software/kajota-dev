import type { Metadata } from "next";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RevealObserver from "@/components/RevealObserver";
import {
  PartnersBenefits,
  PartnersFit,
  PartnersLevels,
  PartnersRegister,
  PartnersSteps,
} from "@/components/partners/Sections";
import {
  PARTNERS_CTA,
  PARTNERS_FORM_HREF,
  partnersFaq,
  partnersFooterLinks,
  partnersHero,
  partnersNav,
} from "@/content/partners";
import { SITE_NAME } from "@/lib/config";

const title = `Programa de partners | ${SITE_NAME}`;
const description =
  "¿Conoce un negocio que está perdiendo dinero? Preséntenoslo a Kajota y gane una comisión del 15%, o hasta el 40% como partner VIP. Usted presenta, nosotros hacemos la venta.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/partners" },
  openGraph: { type: "website", locale: "es_CR", url: "/partners", siteName: SITE_NAME, title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function PartnersPage() {
  return (
    // .theme-partners aplica la paleta verde solo en esta página (ver globals.css).
    <div className="theme-partners text-ink">
      <Header items={partnersNav} ctaText={PARTNERS_CTA} ctaHref={PARTNERS_FORM_HREF} badge="Partners" />
      <main id="contenido">
        <Hero
          title={partnersHero.title}
          subtitle={partnersHero.subtitle}
          ctaText={PARTNERS_CTA}
          ctaHref={PARTNERS_FORM_HREF}
          secondaryCta={partnersHero.secondaryCta}
          trust={partnersHero.trust}
        />
        <PartnersSteps />
        <PartnersLevels />
        <PartnersBenefits />
        <PartnersFit />
        <PartnersRegister />
        <Faq title={partnersFaq.title} items={partnersFaq.items} alt />
      </main>
      <Footer links={partnersFooterLinks} />
      <RevealObserver />
    </div>
  );
}
