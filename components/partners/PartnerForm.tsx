"use client";

import { CircleAlert, CircleCheck, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  MOTIVATION_MIN,
  TEXT_MAX,
  partnerBlocks as B,
  partnerLabels as L,
  partnerOptions as O,
  partnerUi as UI,
} from "@/content/partners";
import {
  PARTNER_MAX_LEN as MAX,
  emptyPartner,
  validatePartner,
  type PartnerData,
  type PartnerErrors,
} from "@/lib/partner";
import { Checkbox, TextArea, TextField } from "@/components/form/fields";
import { ChipGroup, SelectField } from "./fields";

type SubmitProblem = null | "error" | "duplicate" | "rate_limited";

const blockClass = "space-y-8 border-t border-line pt-8 first:border-t-0 first:pt-0";
const legendClass = "mb-6 font-display text-xl font-semibold text-ink sm:text-2xl";

export default function PartnerForm() {
  const [data, setData] = useState<PartnerData>(emptyPartner);
  const [errors, setErrors] = useState<PartnerErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [problem, setProblem] = useState<SubmitProblem>(null);
  const [sent, setSent] = useState(false);
  // Campo trampa contra bots (invisible para personas).
  const [honeypot, setHoneypot] = useState("");

  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const set = <K extends keyof PartnerData>(key: K, value: PartnerData[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  // Al confirmar: subir a la tarjeta y mover el foco al título.
  useEffect(() => {
    if (!sent) return;
    const card = cardRef.current;
    if (card && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  }, [sent]);

  const focusFirstError = (errs: PartnerErrors) => {
    const first = Object.keys(errs)[0];
    if (!first) return;
    requestAnimationFrame(() => {
      const el = document.getElementById(`f-${first}`);
      const target =
        el instanceof HTMLFieldSetElement ? el.querySelector<HTMLInputElement>("input") : el;
      target?.focus();
      el?.scrollIntoView({ block: "center" });
    });
  };

  const handleSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (submitting) return;
    const errs = validatePartner(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      focusFirstError(errs);
      return;
    }

    setSubmitting(true);
    setProblem(null);

    let ok = false;
    let failure: SubmitProblem = "error";
    try {
      const res = await fetch("/api/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: honeypot }),
      });
      if (res.ok) ok = true;
      else if (res.status === 409) failure = "duplicate";
      else if (res.status === 429) failure = "rate_limited";
    } catch {
      // Sin conexión: se queda en "error".
    }
    setSubmitting(false);

    if (!ok) {
      setProblem(failure);
      return;
    }
    // Solo se muestra la confirmación si el servidor confirmó que guardó.
    setSent(true);
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  if (sent) {
    const firstName = data.name.trim().split(/\s+/)[0];
    return (
      <div
        ref={cardRef}
        className="scroll-mt-24 rounded-2xl border border-line bg-white p-8 shadow-soft sm:p-12"
        role="status"
      >
        <CircleCheck aria-hidden className="size-10 text-brand" strokeWidth={1.5} />
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="mt-6 font-display text-3xl font-bold text-ink focus:outline-none sm:text-4xl"
        >
          {UI.successTitle(firstName)}
        </h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-ink">{UI.successText}</p>
      </div>
    );
  }

  return (
    <div ref={cardRef} className="scroll-mt-24 rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-10">
      <form noValidate onSubmit={handleSubmit} className="relative" aria-label="Solicitud de partner">
        {errorCount > 0 && (
          <p role="alert" className="mb-6 flex items-center gap-2 text-sm font-medium text-danger">
            <CircleAlert aria-hidden className="size-4 shrink-0" />
            {UI.errorSummary}
          </p>
        )}

        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="f-website">No llenar este campo</label>
          <input
            id="f-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="space-y-10">
          <fieldset className={blockClass}>
            <legend className={legendClass}>{B.you}</legend>
            <TextField
              name="name"
              label={L.name}
              value={data.name}
              onChange={(v) => set("name", v)}
              error={errors.name}
              autoComplete="name"
              maxLength={MAX.name}
              required
            />
            <div className="grid gap-8 sm:grid-cols-2 sm:gap-5">
              <TextField
                name="phone"
                label={L.phone}
                hint={L.phoneHint}
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="8888 8888"
                maxLength={MAX.phone}
                value={data.phone}
                onChange={(v) => set("phone", v)}
                error={errors.phone}
                required
              />
              <TextField
                name="email"
                label={L.email}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="nombre@correo.com"
                maxLength={MAX.email}
                value={data.email}
                onChange={(v) => set("email", v)}
                error={errors.email}
                required
              />
            </div>
            <TextField
              name="zone"
              label={L.zone}
              placeholder={L.zonePlaceholder}
              autoComplete="address-level2"
              maxLength={MAX.zone}
              value={data.zone}
              onChange={(v) => set("zone", v)}
              error={errors.zone}
              required
            />
            <SelectField
              name="occupation"
              label={L.occupation}
              placeholder={L.occupationPlaceholder}
              options={O.occupation}
              value={data.occupation}
              onChange={(v) => set("occupation", v)}
              error={errors.occupation}
              required
            />
            <TextField
              name="company"
              label={L.company}
              autoComplete="organization"
              maxLength={MAX.company}
              value={data.company}
              onChange={(v) => set("company", v)}
              error={errors.company}
            />
          </fieldset>

          <fieldset className={blockClass}>
            <legend className={legendClass}>{B.network}</legend>
            <ChipGroup
              name="networkSize"
              label={L.networkSize}
              options={O.networkSize}
              value={data.networkSize}
              onChange={(v) => set("networkSize", v)}
              error={errors.networkSize}
              required
            />
            <ChipGroup
              multiple
              name="sectors"
              label={L.sectors}
              hint={L.sectorsHint}
              options={O.sectors}
              value={data.sectors}
              onChange={(v) => set("sectors", v)}
              error={errors.sectors}
              required
            />
            <ChipGroup
              multiple
              name="painAreas"
              label={L.painAreas}
              hint={L.painAreasHint}
              options={O.painAreas}
              value={data.painAreas}
              onChange={(v) => set("painAreas", v)}
              error={errors.painAreas}
              required
            />
            <TextArea
              name="prospectNotes"
              label={L.prospectNotes}
              placeholder={L.prospectNotesPlaceholder}
              maxLength={TEXT_MAX}
              value={data.prospectNotes}
              onChange={(v) => set("prospectNotes", v)}
              error={errors.prospectNotes}
            />
          </fieldset>

          <fieldset className={blockClass}>
            <legend className={legendClass}>{B.why}</legend>
            <ChipGroup
              name="motivation"
              label={L.motivation}
              options={O.motivation}
              value={data.motivation}
              onChange={(v) => set("motivation", v)}
              error={errors.motivation}
              required
            />
            <TextArea
              name="motivationText"
              label={L.motivationText}
              minLength={MOTIVATION_MIN}
              maxLength={TEXT_MAX}
              value={data.motivationText}
              onChange={(v) => set("motivationText", v)}
              error={errors.motivationText}
              required
            />
            <Checkbox
              name="acceptedRules"
              label={L.acceptedRules}
              checked={data.acceptedRules}
              onChange={(v) => set("acceptedRules", v)}
              error={errors.acceptedRules}
            />
          </fieldset>
        </div>

        {problem && (
          <p role="alert" className="mt-8 flex items-start gap-2 text-sm font-medium text-danger">
            <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
            {problem === "duplicate"
              ? UI.duplicate
              : problem === "rate_limited"
                ? UI.rateLimited
                : UI.submitError}
          </p>
        )}

        <div className="mt-10">
          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-hover disabled:cursor-wait disabled:opacity-70 sm:w-auto"
          >
            {submitting ? UI.sending : UI.submit}
            <Send aria-hidden className="size-4" />
          </button>
          <p className="mt-3 text-sm leading-relaxed text-muted">{UI.submitNote}</p>
        </div>
      </form>
    </div>
  );
}
