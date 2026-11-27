import { Check, Coins, Eye, Handshake, ShieldCheck } from "lucide-react";
import Section, { SectionHeading } from "@/components/Section";
import {
  PARTNERS_FORM_ID,
  partnersBenefits,
  partnersFit,
  partnersLevels,
  partnersRegister,
  partnersSteps,
} from "@/content/partners";
import PartnerForm from "./PartnerForm";

export function PartnersSteps() {
  return (
    <Section id="como-funciona" alt labelledBy="steps-title">
      <SectionHeading id="steps-title" title={partnersSteps.title} subtitle={partnersSteps.subtitle} />
      <ol data-reveal className="mt-14 grid gap-5 md:grid-cols-3">
        {partnersSteps.steps.map((step, i) => (
          <li key={step.title} className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <span aria-hidden className="block font-display text-5xl leading-none font-bold text-brand">
              {i + 1}
            </span>
            <h3 className="mt-6 font-display text-xl font-semibold text-ink">
              <span className="sr-only">Paso {i + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function PartnersLevels() {
  return (
    <Section id="niveles" labelledBy="levels-title">
      <SectionHeading id="levels-title" title={partnersLevels.title} subtitle={partnersLevels.subtitle} />
      <ul data-reveal className="mt-14 grid gap-5 md:grid-cols-2">
        {partnersLevels.levels.map((level) => (
          <li
            key={level.name}
            className={`rounded-2xl border p-6 sm:p-8 ${
              level.featured ? "border-brand bg-mint" : "border-line bg-white"
            }`}
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl font-semibold text-ink">{level.name}</h3>
              <p className="font-display text-5xl leading-none font-bold text-brand tabular-nums">
                {level.percent}
              </p>
            </div>
            <p className="mt-3 leading-relaxed text-muted">{level.tagline}</p>
            {level.featured && (
              <p className="mt-6 text-sm font-semibold text-ink">Requisitos:</p>
            )}
            <ul className={`${level.featured ? "mt-3" : "mt-6"} space-y-3`}>
              {level.points.map((point) => (
                <li key={point} className="flex items-start gap-3 leading-relaxed text-ink">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" strokeWidth={2.5} />
                  {point}
                </li>
              ))}
            </ul>
            {level.featured && (
              <p className="mt-6 border-t border-brand/20 pt-4 text-sm leading-relaxed text-muted">
                {partnersLevels.vipNote}
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

const benefitIcons = {
  coins: Coins,
  handshake: Handshake,
  shield: ShieldCheck,
  eye: Eye,
} as const;

export function PartnersBenefits() {
  return (
    <Section id="beneficios" alt labelledBy="benefits-title">
      <SectionHeading id="benefits-title" title={partnersBenefits.title} />
      <ul data-reveal className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {partnersBenefits.items.map((item) => {
          const Icon = benefitIcons[item.icon];
          return (
            <li key={item.title}>
              <span className="grid size-12 place-items-center rounded-xl bg-mint text-brand">
                <Icon aria-hidden className="size-6" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function PartnersFit() {
  const { who, partners } = partnersFit;
  return (
    <section id="a-quien" aria-labelledby="fit-who-title" className="bg-ink py-20 text-white sm:py-28">
      <div data-reveal className="mx-auto grid w-full max-w-6xl gap-14 px-5 sm:px-8 md:grid-cols-2 md:gap-16">
        <div>
          <h2
            id="fit-who-title"
            className="font-display text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl"
          >
            {who.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">{who.intro}</p>
          <ul className="mt-6 space-y-3">
            {who.signals.map((s) => (
              <li key={s} className="flex items-start gap-3 leading-relaxed">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-[#7fd1ad]" strokeWidth={2.5} />
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-white/15 pt-6 text-[15px] leading-relaxed text-white/70">
            {who.exclusions}
          </p>
        </div>
        <div>
          <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl">
            {partners.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">{partners.intro}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {partners.chips.map((c) => (
              <li
                key={c}
                className="inline-flex min-h-11 items-center rounded-xl border border-white/20 bg-white/5 px-4 text-[15px] font-medium"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function PartnersRegister() {
  return (
    <section
      id={PARTNERS_FORM_ID}
      aria-labelledby="registro-title"
      className="border-t border-line bg-white py-20 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="registro-title" title={partnersRegister.title} subtitle={partnersRegister.text} />
          <div data-reveal className="mt-8 rounded-2xl border border-line bg-mint p-6">
            <h3 className="font-display text-lg font-semibold text-ink">{partnersRegister.rulesTitle}</h3>
            <ul className="mt-4 space-y-3">
              {partnersRegister.rules.map((rule) => (
                <li key={rule} className="flex items-start gap-3 leading-relaxed text-ink">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" strokeWidth={2.5} />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <PartnerForm />
      </div>
    </section>
  );
}
