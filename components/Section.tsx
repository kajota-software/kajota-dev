type Props = {
  id?: string;
  /** Fondo alterno muy sutil (#F8FAF9) para separar secciones. */
  alt?: boolean;
  className?: string;
  children: React.ReactNode;
  labelledBy?: string;
};

export default function Section({ id, alt, className = "", children, labelledBy }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-20 sm:py-28 ${alt ? "bg-alt" : "bg-white"} ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  title,
  subtitle,
  center,
  className = "",
}: {
  id: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div data-reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""} ${className}`}>
      <h2
        id={id}
        className="font-display text-3xl leading-[1.1] font-semibold tracking-tight text-balance text-ink sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted">{subtitle}</p>
      )}
    </div>
  );
}
