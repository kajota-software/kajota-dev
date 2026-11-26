import { finalCta } from "@/content/landing";
import CtaButton from "./CtaButton";

export default function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="bg-mint py-20 sm:py-28">
      <div data-reveal className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2
          id="final-title"
          className="max-w-3xl font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance text-ink sm:text-6xl"
        >
          {finalCta.title}
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">{finalCta.text}</p>
        <div className="mt-9">
          <CtaButton size="lg" />
        </div>
      </div>
    </section>
  );
}
