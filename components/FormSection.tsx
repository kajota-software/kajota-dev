import { formSection } from "@/content/landing";
import { FORM_ID } from "@/lib/config";
import DiagnosticForm from "./form/DiagnosticForm";
import { SectionHeading } from "./Section";

export default function FormSection() {
  return (
    <section id={FORM_ID} aria-labelledby="diagnostico-title" className="border-t border-line bg-white py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="diagnostico-title" title={formSection.title} subtitle={formSection.subtitle} />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
            Son cuatro pasos cortos. Al final le llevamos a WhatsApp con todo listo para enviar.
          </p>
        </div>
        <DiagnosticForm />
      </div>
    </section>
  );
}
