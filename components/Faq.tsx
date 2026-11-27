import { Plus } from "lucide-react";
import { faq } from "@/content/landing";
import Section, { SectionHeading } from "./Section";

/** Acordeón nativo con <details>: accesible y sin JavaScript. */
export default function Faq({
  title = faq.title,
  items = faq.items,
  alt = false,
}: {
  title?: string;
  items?: { q: string; a: string }[];
  alt?: boolean;
} = {}) {
  return (
    <Section id="preguntas" alt={alt} labelledBy="faq-title">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading id="faq-title" title={title} />
        <div data-reveal className="divide-y divide-line border-y border-line">
          {items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  aria-hidden
                  className="size-5 shrink-0 text-muted transition-transform group-open:rotate-45"
                />
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
