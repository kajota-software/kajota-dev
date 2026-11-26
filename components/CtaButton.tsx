import { ArrowRight } from "lucide-react";
import { CTA_TEXT, FORM_HREF } from "@/lib/config";

type Props = {
  size?: "md" | "lg";
  className?: string;
  /** Oculta la flecha (útil en espacios estrechos). */
  plain?: boolean;
};

/** Botón principal. Siempre usa CTA_TEXT y baja al formulario. */
export default function CtaButton({ size = "md", className = "", plain }: Props) {
  const sizes =
    size === "lg"
      ? "min-h-13 px-6 text-base sm:text-[17px]"
      : "min-h-11 px-5 text-[15px]";
  return (
    <a
      href={FORM_HREF}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-brand font-semibold text-white transition-colors hover:bg-brand-hover ${sizes} ${className}`}
    >
      {CTA_TEXT}
      {!plain && (
        <ArrowRight
          aria-hidden
          className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
        />
      )}
    </a>
  );
}
