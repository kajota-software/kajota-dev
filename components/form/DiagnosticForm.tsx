"use client";

import { ArrowLeft, ArrowRight, CircleAlert, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  MAX_PAINS,
  MIN_WANT_TO_KNOW,
  OTHER,
  formLabels as L,
  formOptions as O,
  formSteps,
  formUi as UI,
} from "@/content/form";
import {
  buildWhatsAppUrl,
  emptyLead,
  sendLead,
  trackLead,
  type LeadData,
} from "@/lib/lead";
import { validateStep, type LeadErrors } from "@/lib/validation";
import { Checkbox, ChoiceGroup, TextArea, TextField } from "./fields";

type Errors = LeadErrors;

const TOTAL = formSteps.length;

/** Abre WhatsApp en una pestaña nueva; si el navegador la bloquea, navega en la misma. */
function openWhatsApp(url: string) {
  const win = window.open(url, "_blank");
  if (win) win.opener = null;
  else window.location.href = url;
}

export default function DiagnosticForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<LeadData>(emptyLead);
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  // Campo trampa contra bots (invisible para personas).
  const [honeypot, setHoneypot] = useState("");

  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const set = <K extends keyof LeadData>(key: K, value: LeadData[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    // Al corregir un campo, se limpia su error.
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  // Al cambiar de paso: subir al inicio de la tarjeta y mover el foco al título.
  useEffect(() => {
    if (!moved.current) return;
    const card = cardRef.current;
    if (card && card.getBoundingClientRect().top < 0) {
      card.scrollIntoView({ block: "start" });
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [step, sentUrl]);

  const focusFirstError = (errs: Errors) => {
    const first = Object.keys(errs)[0];
    if (!first) return;
    requestAnimationFrame(() => {
      const el = document.getElementById(`f-${first}`);
      const target =
        el instanceof HTMLFieldSetElement
          ? el.querySelector<HTMLInputElement>("input:not(:disabled)")
          : el;
      target?.focus();
      el?.scrollIntoView({ block: "center" });
    });
  };

  const handleSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const errs = validateStep(step, data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      focusFirstError(errs);
      return;
    }
    moved.current = true;

    if (step < TOTAL - 1) {
      setStep((s) => s + 1);
      return;
    }

    // Envío final
    const url = buildWhatsAppUrl(data);
    sendLead(data, honeypot);
    trackLead();
    setSentUrl(url);
    openWhatsApp(url);
  };

  const back = () => {
    moved.current = true;
    setErrors({});
    setStep((s) => Math.max(0, s - 1));
  };

  const errorCount = Object.values(errors).filter(Boolean).length;
  const progress = ((step + 1) / TOTAL) * 100;

  if (sentUrl) {
    return (
      <div
        ref={cardRef}
        className="scroll-mt-24 rounded-2xl bg-mint p-8 sm:p-12"
        role="status"
      >
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-3xl font-bold text-ink focus:outline-none sm:text-4xl"
        >
          {UI.successTitle}
        </h3>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-muted">{UI.successText}</p>
        <p className="mt-8 text-sm text-muted">{UI.successFallback}</p>
        <a
          href={sentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 font-semibold text-white hover:bg-brand-hover"
        >
          <MessageCircle aria-hidden className="size-5" />
          {UI.successButton}
        </a>
      </div>
    );
  }

  return (
    <div ref={cardRef} className="scroll-mt-24">
      {/* Progreso */}
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-sm font-semibold text-brand">{UI.stepOf(step + 1, TOTAL)}</p>
          <ol className="hidden gap-4 text-sm sm:flex" aria-label="Pasos del formulario">
            {formSteps.map((s, i) => (
              <li
                key={s.title}
                aria-current={i === step ? "step" : undefined}
                className={i === step ? "font-semibold text-ink" : i < step ? "text-brand" : "text-muted"}
              >
                {s.title}
              </li>
            ))}
          </ol>
        </div>
        <div
          className="mt-3 h-1 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-label="Progreso del formulario"
          aria-valuemin={1}
          aria-valuemax={TOTAL}
          aria-valuenow={step + 1}
          aria-valuetext={UI.stepOf(step + 1, TOTAL)}
        >
          <div
            className="h-full rounded-full bg-brand transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <form noValidate onSubmit={handleSubmit} className="relative pt-10">
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-2xl font-semibold text-ink focus:outline-none sm:text-3xl"
        >
          {formSteps[step].title}
        </h3>

        {errorCount > 0 && (
          <p
            role="alert"
            className="mt-4 flex items-center gap-2 text-sm font-medium text-danger"
          >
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

        <div className="mt-8 space-y-10">
          {step === 0 && (
            <>
              <TextField
                name="businessName"
                label={L.businessName}
                value={data.businessName}
                onChange={(v) => set("businessName", v)}
                error={errors.businessName}
                autoComplete="organization"
                maxLength={120}
                required
              />
              <ChoiceGroup
                name="businessType"
                label={L.businessType}
                options={O.businessType}
                value={data.businessType}
                onChange={(v) => set("businessType", v)}
                error={errors.businessType}
                required
              />
              {data.businessType === OTHER && (
                <TextField
                  name="businessTypeOther"
                  label={L.businessTypeOther}
                  value={data.businessTypeOther}
                  onChange={(v) => set("businessTypeOther", v)}
                  error={errors.businessTypeOther}
                  maxLength={80}
                  required
                />
              )}
              <ChoiceGroup
                name="employees"
                label={L.employees}
                options={O.employees}
                value={data.employees}
                onChange={(v) => set("employees", v)}
                error={errors.employees}
                columns={3}
                required
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  name="province"
                  label={L.province}
                  value={data.province}
                  onChange={(v) => set("province", v)}
                  error={errors.province}
                  autoComplete="address-level1"
                  maxLength={40}
                  required
                />
                <TextField
                  name="canton"
                  label={L.canton}
                  value={data.canton}
                  onChange={(v) => set("canton", v)}
                  error={errors.canton}
                  autoComplete="address-level2"
                  maxLength={40}
                  required
                />
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <ChoiceGroup
                multiple
                name="infoSources"
                label={L.infoSources}
                hint={L.infoSourcesHint}
                options={O.infoSources}
                value={data.infoSources}
                onChange={(v) => set("infoSources", v)}
                error={errors.infoSources}
                required
              />
              <ChoiceGroup
                name="credits"
                label={L.credits}
                options={O.credits}
                value={data.credits}
                onChange={(v) => set("credits", v)}
                error={errors.credits}
                columns={3}
                required
              />
              <ChoiceGroup
                name="reportHours"
                label={L.reportHours}
                options={O.reportHours}
                value={data.reportHours}
                onChange={(v) => set("reportHours", v)}
                error={errors.reportHours}
                required
              />
              <ChoiceGroup
                name="monthlySales"
                label={L.monthlySales}
                options={O.monthlySales}
                value={data.monthlySales}
                onChange={(v) => set("monthlySales", v)}
                error={errors.monthlySales}
                required
              />
            </>
          )}

          {step === 2 && (
            <>
              <ChoiceGroup
                multiple
                max={MAX_PAINS}
                name="pains"
                label={L.pains}
                hint={L.painsHint}
                options={O.pains}
                value={data.pains}
                onChange={(v) => set("pains", v)}
                error={errors.pains}
                required
              />
              <TextArea
                name="wantToKnow"
                label={L.wantToKnow}
                placeholder={L.wantToKnowPlaceholder}
                value={data.wantToKnow}
                onChange={(v) => set("wantToKnow", v)}
                error={errors.wantToKnow}
                minLength={MIN_WANT_TO_KNOW}
                maxLength={600}
                required
              />
              <ChoiceGroup
                name="urgency"
                label={L.urgency}
                options={O.urgency}
                value={data.urgency}
                onChange={(v) => set("urgency", v)}
                error={errors.urgency}
                columns={1}
                required
              />
              <ChoiceGroup
                name="investment"
                label={L.investment}
                options={O.investment}
                value={data.investment}
                onChange={(v) => set("investment", v)}
                error={errors.investment}
                required
              />
            </>
          )}

          {step === 3 && (
            <>
              <TextField
                name="fullName"
                label={L.fullName}
                value={data.fullName}
                onChange={(v) => set("fullName", v)}
                error={errors.fullName}
                autoComplete="name"
                maxLength={100}
                required
              />
              <ChoiceGroup
                name="role"
                label={L.role}
                options={O.role}
                value={data.role}
                onChange={(v) => set("role", v)}
                error={errors.role}
                required
              />
              <ChoiceGroup
                name="decisionMaker"
                label={L.decisionMaker}
                options={O.decisionMaker}
                value={data.decisionMaker}
                onChange={(v) => set("decisionMaker", v)}
                error={errors.decisionMaker}
                columns={3}
                required
              />
              <TextField
                name="whatsapp"
                label={L.whatsapp}
                hint={L.whatsappHint}
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="8888 8888"
                maxLength={16}
                value={data.whatsapp}
                onChange={(v) => set("whatsapp", v)}
                error={errors.whatsapp}
                required
              />
              <Checkbox
                name="consent"
                label={L.consent}
                checked={data.consent}
                onChange={(v) => set("consent", v)}
                error={errors.consent}
              />
            </>
          )}
        </div>

        <div className="mt-12 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? (
            <button
              type="button"
              onClick={back}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-2 font-semibold text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft aria-hidden className="size-4" />
              {UI.back}
            </button>
          ) : (
            <span className="hidden sm:block" />
          )}
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            {step < TOTAL - 1 ? UI.next : UI.submit}
            {step < TOTAL - 1 ? (
              <ArrowRight aria-hidden className="size-4" />
            ) : (
              <MessageCircle aria-hidden className="size-4" />
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
