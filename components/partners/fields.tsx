"use client";

import { Check, ChevronDown } from "lucide-react";

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-2 text-sm font-medium text-danger">
      {error}
    </p>
  );
}

type ChipGroupProps = {
  name: string;
  label: string;
  options: readonly string[];
  hint?: string;
  error?: string;
  required?: boolean;
} & (
  | { multiple?: false; value: string; onChange: (v: string) => void }
  | { multiple: true; value: string[]; onChange: (v: string[]) => void }
);

/**
 * Opciones en chips: cada chip es un <label> con un radio o checkbox real
 * adentro, así se usa con teclado (Tab, flechas, espacio) y lector de pantalla.
 */
export function ChipGroup(props: ChipGroupProps) {
  const { name, label, options, hint, error, required } = props;
  const id = `f-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

  const isChecked = (opt: string) =>
    props.multiple ? props.value.includes(opt) : props.value === opt;

  const toggle = (opt: string) => {
    if (props.multiple) {
      props.onChange(
        props.value.includes(opt) ? props.value.filter((v) => v !== opt) : [...props.value, opt],
      );
    } else {
      props.onChange(opt);
    }
  };

  return (
    <fieldset id={id} aria-describedby={describedBy} aria-invalid={!!error || undefined}>
      <legend className="font-medium text-ink">
        {label}
        {required && <span className="text-danger" aria-hidden> *</span>}
      </legend>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((opt) => {
          const checked = isChecked(opt);
          return (
            <label
              key={opt}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-[15px] transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand ${
                checked
                  ? "border-brand bg-mint font-medium text-ink"
                  : error
                    ? "border-danger bg-white text-ink hover:bg-alt"
                    : "border-line bg-white text-ink hover:border-rule hover:bg-alt"
              }`}
            >
              <input
                type={props.multiple ? "checkbox" : "radio"}
                name={name}
                value={opt}
                checked={checked}
                onChange={() => toggle(opt)}
                className="sr-only"
              />
              {checked && <Check aria-hidden className="size-4 shrink-0 text-brand" strokeWidth={2.5} />}
              {opt}
            </label>
          );
        })}
      </div>
      <FieldError id={`${id}-error`} error={error} />
    </fieldset>
  );
}

/** Lista desplegable con la misma línea inferior que los demás campos. */
export function SelectField({
  name,
  label,
  placeholder,
  options,
  value,
  onChange,
  error,
  required,
}: {
  name: string;
  label: string;
  placeholder: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
}) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className="block font-medium text-ink">
        {label}
        {required && <span className="text-danger" aria-hidden> *</span>}
      </label>
      <div className="relative mt-1">
        <select
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`block min-h-12 w-full appearance-none rounded-none border-0 border-b-2 bg-transparent px-0 pr-8 text-lg transition-colors focus:border-brand focus:outline-none focus-visible:outline-none ${
            value ? "text-ink" : "text-muted"
          } ${error ? "border-danger" : "border-rule"}`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt} className="text-ink">
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-0 size-5 -translate-y-1/2 text-muted"
        />
      </div>
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}
