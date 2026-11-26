import { fit } from "@/content/landing";
import Section, { SectionHeading } from "./Section";

export default function Fit() {
  return (
    <Section alt labelledBy="fit-title">
      <SectionHeading id="fit-title" title={fit.title} />
      <div data-reveal className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
        {[
          { group: fit.yes, tone: "text-ink" },
          { group: fit.no, tone: "text-muted" },
        ].map(({ group, tone }) => (
          <div key={group.title}>
            <h3 className="font-display text-xl font-semibold text-ink">{group.title}</h3>
            <ul className="mt-4 divide-y divide-line border-t border-line">
              {group.items.map((item) => (
                <li key={item} className={`py-4 leading-relaxed ${tone}`}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
