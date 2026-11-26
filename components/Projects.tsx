import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/landing";

/** Segmento de proyectos: bloque grande, una fila por proyecto con captura real. */
export default function Projects() {
  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-title"
      className="bg-mint py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div data-reveal className="flex flex-col gap-4 border-b border-brand/25 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="proyectos-title"
            className="font-display text-5xl font-bold tracking-tight text-ink sm:text-7xl"
          >
            {projects.title}
          </h2>
          <p className="max-w-sm text-lg leading-relaxed text-muted">{projects.subtitle}</p>
        </div>

        <ol>
          {projects.items.map((pr, i) => (
            <li
              key={pr.name}
              data-reveal
              className={`grid items-center gap-8 border-b border-brand/25 py-12 sm:py-16 lg:gap-16 ${
                i % 2 === 1 ? "lg:grid-cols-[1.35fr_1fr]" : "lg:grid-cols-[1fr_1.35fr]"
              }`}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <p className="font-display text-sm font-semibold text-brand">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  {pr.name}
                </h3>
                <p className="mt-2 font-medium text-ink">{pr.category}</p>
                <p className="mt-4 max-w-md leading-relaxed text-muted">{pr.text}</p>
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand underline decoration-brand/30 decoration-2 underline-offset-[6px] hover:decoration-brand"
                >
                  {pr.domain}
                  <ArrowUpRight aria-hidden className="size-4" />
                  <span className="sr-only">(abre en otra pestaña)</span>
                </a>
              </div>
              <a
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden
                className={`block overflow-hidden rounded-xl bg-white shadow-[0_2px_6px_rgb(22_32_46/0.06),0_24px_48px_rgb(22_32_46/0.10)] transition-transform duration-300 hover:-translate-y-1 ${
                  i % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <Image
                  src={pr.image}
                  alt=""
                  width={1440}
                  height={900}
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="h-auto w-full"
                />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
