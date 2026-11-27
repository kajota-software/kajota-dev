import { ArrowDown } from "lucide-react";
import { hero } from "@/content/landing";
import CtaButton from "./CtaButton";

const VIDEO_BASE = "https://res.cloudinary.com/dv1klrgdi/video/upload";
const VIDEO_ID = "v1795737814/kajota-hero_v0fghw";
const HERO_VIDEO = `${VIDEO_BASE}/${VIDEO_ID}.mp4`;
/** Primer cuadro del video, generado por Cloudinary (se ve mientras carga). */
const HERO_POSTER = `${VIDEO_BASE}/so_0,w_1600,q_auto,f_auto/${VIDEO_ID}.jpg`;

type HeroProps = {
  title?: string;
  subtitle?: string;
  /** Por defecto, CTA_TEXT hacia el formulario de diagnóstico. */
  ctaText?: string;
  ctaHref?: string;
  secondaryCta?: { label: string; href: string };
  trust?: string;
};

/** Sin props es el hero de la landing; /partners le pasa sus propios textos. */
export default function Hero({
  title = hero.title,
  subtitle = hero.subtitle,
  ctaText,
  ctaHref,
  secondaryCta = hero.secondaryCta,
  trust = hero.trust,
}: HeroProps = {}) {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-white pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      {/* Video de fondo, decorativo. Con "reducir movimiento" queda la imagen fija. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-cover bg-center grayscale contrast-[1.05]"
        style={{ backgroundImage: `url(${HERO_POSTER})` }}
      />
      <video
        aria-hidden
        className="absolute inset-0 -z-20 size-full object-cover grayscale contrast-[1.05] motion-reduce:hidden"
        src={HERO_VIDEO}
        poster={HERO_POSTER}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      {/* Capa blanca semitransparente: deja ver el video y mantiene el texto legible. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-white/75" />
      <div className="mx-auto w-full max-w-4xl px-5 text-center sm:px-8">
        <div data-reveal>
          <h1
            id="hero-title"
            className="font-display text-[2.6rem] leading-[1.04] font-bold tracking-tight text-balance text-ink sm:text-6xl lg:text-[4.25rem]"
          >
            {title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
            {subtitle}
          </p>
          <div className="mt-9 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-center sm:gap-6">
            {ctaText ? (
              <CtaButton size="lg" href={ctaHref}>
                {ctaText}
              </CtaButton>
            ) : (
              <CtaButton size="lg" />
            )}
            <a
              href={secondaryCta.href}
              className="inline-flex min-h-12 items-center justify-center gap-2 font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:decoration-brand"
            >
              {secondaryCta.label}
              <ArrowDown aria-hidden className="size-4" />
            </a>
          </div>
          <p className="mt-8 text-[15px] text-muted">{trust}</p>
        </div>
      </div>
    </section>
  );
}
