import { plan } from "@/content/landing";
import CtaButton from "./CtaButton";
import Section, { SectionHeading } from "./Section";

export default function Plan() {
  return (
    <Section id="como-funciona" labelledBy="plan-title">
      <SectionHeading id="plan-title" title={plan.title} />
      <ol data-reveal className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
        {plan.steps.map((step, i) => (
          <li key={step.title}>
            <span aria-hidden className="block font-display text-6xl leading-none font-bold text-brand">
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
      <div className="mt-14">
        <CtaButton size="lg" />
      </div>
    </Section>
  );
}
