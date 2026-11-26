import { CornerDownLeft } from "lucide-react";
import { heroMockup as m } from "@/content/landing";

/** Mockup del producto hecho en código (no es una imagen). Datos ficticios. */
export default function HeroMockup() {
  return (
    <figure
      aria-label="Ejemplo del sistema: una consulta en lenguaje simple y su respuesta, con datos de ejemplo"
      className="mx-auto w-full max-w-lg rounded-2xl bg-alt p-4 sm:p-6"
    >
      <div className="rounded-xl bg-white p-4 shadow-[0_1px_3px_rgb(22_32_46/0.08)] sm:p-5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-muted">Resumen de hoy</p>
          <p className="text-xs font-semibold text-brand">{m.badge}</p>
        </div>

        <dl className="mt-3 grid grid-cols-3 divide-x divide-line border-y border-line">
          {m.kpis.map((k) => (
            <div key={k.label} className="flex flex-col-reverse px-2 py-3 first:pl-0 sm:px-3">
              <dt className="text-[11px] leading-tight text-muted sm:text-xs">{k.label}</dt>
              <dd className="font-display text-base font-semibold text-ink sm:text-xl">{k.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex items-center gap-3 rounded-lg bg-alt px-3.5 py-3">
          <p className="flex-1 text-[15px] font-medium text-ink">{m.question}</p>
          <CornerDownLeft aria-hidden className="size-4 shrink-0 text-muted" />
        </div>

        <div className="mt-4">
          <p className="text-sm text-ink">{m.answerIntro}</p>
          <ul className="mt-2 divide-y divide-line">
            {m.rows.map((r) => (
              <li key={r.name} className="flex items-baseline justify-between gap-3 py-2.5 text-sm">
                <span className="min-w-0 truncate text-ink">
                  {r.name} <span className="text-muted">· {r.days}</span>
                </span>
                <span className="font-display font-semibold whitespace-nowrap text-ink">{r.amount}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted underline decoration-line underline-offset-4">{m.source}</p>
        </div>
      </div>
    </figure>
  );
}
