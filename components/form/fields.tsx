"use client";

import { Check } from "lucide-react";

/** Campo de una sola línea inferior (sin cuadro). La línea tiene contraste 3:1. */
const inputBase =
  "block w-full rounded-none border-0 border-b-2 bg-transparent px-0 text-lg text-ink placeholder:text-muted transition-colors focus:border-brand focus:outline-none focus-visible:outline-none";

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-2 text-sm font-medium text-danger">
      {error}
    </p>
  );
}

type TextFieldProps = {
  name: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
  required?: boolean;
  type?: "text" | "tel" | "email";
  inputMode?: "text" | "tel" | "numeric" | "email";
  autoComplete?: string;
  placeholder?: string;
  maxLength?: number;
};

export function TextField({
  name,
  label,
  value,
  onChange,
  error,
  hint,
  required,
  type = "text",
  inputMode,
  autoComplete,
  placeholder,
  maxLength,
}: TextFieldProps) {
  const id = `f-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="block font-medium text-ink">
        {label}
        {required && <span className="text-danger" aria-hidden> *</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      )}
      <input
        id={id}
        name={name}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        placeholder={placeholder}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className={`${inputBase} mt-1 min-h-12 ${error ? "border-danger" : "border-rule"}`}
      />
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}

type TextAreaProps = Omit<TextFieldProps, "type" | "inputMode" | "autoComplete"> & {
  minLength?: number;
};

export function TextArea({
  name,
  label,
  value,
  onChange,
  error,
  hint,
  required,
  placeholder,
  maxLength,
  minLength,
}: TextAreaProps) {
  const id = `f-${name}`;
  const describedBy = [`${id}-count`, hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  const len = value.trim().length;
  return (
    <div>
      <label htmlFor={id} className="block font-medium text-ink">
        {label}
        {required && <span className="text-danger" aria-hidden> *</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      )}
      <textarea
        id={id}
        name={name}
        rows={4}
        placeholder={placeholder}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className={`${inputBase} mt-1 resize-y py-3 leading-relaxed ${error ? "border-danger" : "border-rule"}`}
      />
      <div className="flex items-start justify-between gap-3">
        <FieldError id={`${id}-error`} error={error} />
        {minLength ? (
          <p id={`${id}-count`} className="mt-2 ml-auto shrink-0 text-xs text-muted">
            {len < minLength ? `${len}/${minLength} mínimo` : `${len} caracteres`}
          </p>
        ) : null}
      </div>
    </div>
  );
}

type ChoiceGroupProps = {
  name: string;
  label: string;
  options: readonly string[];
  hint?: string;
  error?: string;
  required?: boolean;
  columns?: 1 | 2 | 3;
} & (
  | { multiple?: false; value: string; onChange: (v: string) => void; max?: never }
  | { multiple: true; value: string[]; onChange: (v: string[]) => void; max?: number }
);

/** Grupo de opciones (radio o casillas) con tarjetas grandes y táctiles. */
export function ChoiceGroup(props: ChoiceGroupProps) {
  const { name, label, options, hint, error, required, columns = 2 } = props;
  const id = `f-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const cols = columns === 1 ? "" : columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";

  const isChecked = (opt: string) =>
    props.multiple ? props.value.includes(opt) : props.value === opt;

  const atMax = props.multiple && props.max !== undefined && props.value.length >= props.max;

  const toggle = (opt: string) => {
    if (props.multiple) {
      const next = props.value.includes(opt)
        ? props.value.filter((v) => v !== opt)
        : [...props.value, opt];
      props.onChange(next);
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
      <div className={`mt-2 grid gap-x-8 ${cols}`}>
        {options.map((opt) => {
          const checked = isChecked(opt);
          const disabled = !!atMax && !checked;
          return (
            <label
              key={opt}
              className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-md py-1.5 text-base text-ink has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand ${
                disabled ? "cursor-not-allowed text-muted" : ""
              } ${checked ? "font-medium" : ""}`}
            >
              <input
                type={props.multiple ? "checkbox" : "radio"}
                name={name}
                value={opt}
                checked={checked}
                disabled={disabled}
                onChange={() => toggle(opt)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={`grid size-5 shrink-0 place-items-center border-2 transition-colors ${
                  props.multiple ? "rounded-[5px]" : "rounded-full"
                } ${
                  checked
                    ? "border-brand bg-brand text-white"
                    : error
                      ? "border-danger bg-white"
                      : "border-rule bg-white"
                }`}
              >
                {checked &&
                  (props.multiple ? (
                    <Check className="size-3.5" strokeWidth={3} />
                  ) : (
                    <span className="size-2 rounded-full bg-white" />
                  ))}
              </span>
              {opt}
            </label>
          );
        })}
      </div>
      <FieldError id={`${id}-error`} error={error} />
    </fieldset>
  );
}

export function Checkbox({
  name,
  label,
  checked,
  onChange,
  error,
}: {
  name: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
}) {
  const id = `f-${name}`;
  return (
    <div>
      <label
        htmlFor={id}
        className="flex min-h-11 cursor-pointer items-start gap-3 rounded-md py-1.5 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand"
      >
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          required
          aria-required
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="sr-only"
        />
        <span
          aria-hidden
          className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border-2 ${
            checked ? "border-brand bg-brand text-white" : error ? "border-danger bg-white" : "border-rule bg-white"
          }`}
        >
          {checked && <Check className="size-3.5" strokeWidth={3} />}
        </span>
        <span className="text-base leading-relaxed text-ink">
          {label}
          <span className="text-danger" aria-hidden> *</span>
        </span>
      </label>
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}
