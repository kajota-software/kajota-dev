import Image from "next/image";
import { transformation as t } from "@/content/landing";
import CtaButton from "./CtaButton";
import Section, { SectionHeading } from "./Section";

/** Imagen del dueño tranquilo + Antes / Después: cada problema frente a su cambio. */
export default function Transformation() {
  const rows = t.before.items.map((before, i) => ({ before, after: t.after.items[i] }));
  return (
    <Section labelledBy="cambio-title">
      <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-alt lg:sticky lg:top-28">
          <Image
            src={t.image.src}
            alt={t.image.alt}
            fill
            sizes="(min-width: 1152px) 460px, (min-width: 1024px) 40vw, 100vw"
            loading="lazy"
            className="object-cover"
          />
        </div>

        <div>
          <SectionHeading id="cambio-title" title={t.title} />
          <ul data-reveal className="mt-10 border-t border-line">
            {rows.map((r) => (
              <li key={r.before} className="border-b border-line py-5">
                <p className="text-[15px] leading-relaxed text-muted">
                  <span className="mr-2 text-sm font-semibold">{t.before.title}:</span>
                  {r.before}
                </p>
                <p className="mt-1.5 leading-relaxed font-medium text-ink">
                  <span className="mr-2 text-sm font-semibold text-brand">{t.after.title}:</span>
                  {r.after}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <CtaButton size="lg" />
          </div>
        </div>
      </div>
    </Section>
  );
}
