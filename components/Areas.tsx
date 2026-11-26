import { areas } from "@/content/landing";
import Section, { SectionHeading } from "./Section";

export default function Areas() {
  return (
    <Section alt labelledBy="areas-title">
      <SectionHeading id="areas-title" title={areas.title} subtitle={areas.subtitle} />
      <dl data-reveal className="mt-14 border-t border-line">
        {areas.items.map(({ title, question, note }) => (
          <div
            key={title}
            className="grid gap-1 border-b border-line py-6 sm:grid-cols-[14rem_1fr] sm:gap-8"
          >
            <dt className="pt-1 font-medium text-muted">{title}</dt>
            <dd>
              <p className="font-display text-xl leading-snug font-semibold text-ink sm:text-2xl">
                “{question}”
              </p>
              {note && <p className="mt-2 text-[15px] text-muted">{note}</p>}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
