/**
 * Logo: isotipo (public/kajota-isotipo.png) + nombre.
 * El PNG es una figura blanca con fondo transparente; se usa como máscara
 * para pintarla de cualquier color con CSS (por defecto, el color del texto).
 */
export function Isotipo({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block aspect-[1118/558] bg-current [mask-image:url(/kajota-isotipo.png)] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] ${className}`}
    />
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <a
      href="#inicio"
      aria-label="Kajota Software, ir al inicio"
      className={`inline-flex min-h-11 items-center gap-2.5 font-display text-lg font-bold tracking-tight text-ink ${className}`}
    >
      <Isotipo className="h-[18px] text-brand" />
      <span>
        Kajota<span className="ml-1 font-medium text-muted">Software</span>
      </span>
    </a>
  );
}
