import { transformation as t } from "@/content/landing";
import CtaButton from "./CtaButton";
import Section, { SectionHeading } from "./Section";

/** Antes / Después en filas: cada problema frente a su cambio. */
export default function Transformation() {
  const rows = t.before.items.map((before, i) => ({ before, after: t.after.items[i] }));
  return (
    <Section labelledBy="cambio-title">
      <SectionHeading id="cambio-title" title={t.title} />
      <div data-reveal className="mt-14">
        <div className="hidden grid-cols-2 gap-10 pb-4 md:grid">
          <p className="font-display text-lg font-semibold text-muted">{t.before.title}</p>
          <p className="font-display text-lg font-semibold text-brand">{t.after.title}</p>
        </div>
        <ul className="border-t border-line">
          {rows.map((r) => (
            <li key={r.before} className="grid gap-2 border-b border-line py-5 md:grid-cols-2 md:gap-10">
              <p className="leading-relaxed text-muted">
                <span className="mr-2 text-sm font-semibold md:hidden">{t.before.title}:</span>
                {r.before}
              </p>
              <p className="leading-relaxed font-medium text-ink">
                <span className="mr-2 text-sm font-semibold text-brand md:hidden">{t.after.title}:</span>
                {r.after}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-14">
        <CtaButton size="lg" />
      </div>
    </Section>
  );
}
