import { ArrowDown } from "lucide-react";
import { hero } from "@/content/landing";
import CtaButton from "./CtaButton";
import HeroMockup from "./HeroMockup";

export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="bg-white pt-28 pb-20 sm:pt-40 sm:pb-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div data-reveal>
          <h1
            id="hero-title"
            className="font-display text-[2.6rem] leading-[1.04] font-bold tracking-tight text-balance text-ink sm:text-6xl lg:text-[4.25rem]"
          >
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
            {hero.subtitle}
          </p>
          <div className="mt-9 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <CtaButton size="lg" />
            <a
              href={hero.secondaryCta.href}
              className="inline-flex min-h-12 items-center justify-center gap-2 font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:decoration-brand"
            >
              {hero.secondaryCta.label}
              <ArrowDown aria-hidden className="size-4" />
            </a>
          </div>
          <p className="mt-8 text-[15px] text-muted">{hero.trust}</p>
        </div>
        <div data-reveal>
          <HeroMockup />
        </div>
      </div>
    </section>
  );
}
