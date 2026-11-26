import { problem as p } from "@/content/landing";
import CtaButton from "./CtaButton";
import Section, { SectionHeading } from "./Section";

export default function Problem() {
  return (
    <Section id="problema" alt labelledBy="problema-title">
      <SectionHeading id="problema-title" title={p.title} />

      <div data-reveal className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h3 className="font-display text-xl font-semibold text-ink">{p.external.title}</h3>
          <ul className="mt-4 divide-y divide-line border-t border-line">
            {p.external.items.map((item) => (
              <li key={item} className="py-4 leading-relaxed text-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold text-ink">{p.internal.title}</h3>
          <p className="mt-4 border-t border-line pt-4 text-lg leading-relaxed text-muted">{p.internal.text}</p>
        </div>
      </div>

      <div data-reveal className="mt-20">
        <h3 className="text-lg font-medium text-muted">{p.questions.title}</h3>
        <ul className="mt-6 space-y-3 sm:space-y-4">
          {p.questions.items.map((q) => (
            <li
              key={q}
              className="font-display text-2xl leading-snug font-semibold tracking-tight text-ink sm:text-4xl"
            >
              {q}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{p.questions.footnote}</p>
      </div>

      <figure data-reveal className="mt-20 border-t border-line pt-14">
        <blockquote className="max-w-3xl font-display text-3xl leading-tight font-semibold tracking-tight text-balance text-brand sm:text-4xl">
          {p.philosophical}
        </blockquote>
        <div className="mt-8">
          <CtaButton />
        </div>
      </figure>
    </Section>
  );
}
