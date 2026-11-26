import { stakes as s } from "@/content/landing";
import Section, { SectionHeading } from "./Section";

export default function Stakes() {
  return (
    <Section labelledBy="stakes-title">
      <SectionHeading id="stakes-title" title={s.title} subtitle={s.subtitle} />
      <ul data-reveal className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {s.items.map(({ title, text }) => (
          <li key={title} className="border-t-2 border-ink pt-5">
            <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
