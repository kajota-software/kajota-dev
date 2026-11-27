/**
 * Reglas del formulario, compartidas por el navegador (por paso) y por el
 * servidor (todo junto, antes de guardar en MongoDB).
 */
import {
  MAX_PAINS,
  MIN_WANT_TO_KNOW,
  OTHER,
  formOptions as O,
  formSteps,
  formUi as UI,
} from "@/content/form";
import { emptyLead, isValidCrPhone, normalizeCrPhone, type LeadData } from "@/lib/lead";

export type LeadErrors = Partial<Record<keyof LeadData, string>>;

/** Validación de un paso. Devuelve los errores en el orden de los campos. */
export function validateStep(step: number, d: LeadData): LeadErrors {
  const e: LeadErrors = {};
  const req = (k: keyof LeadData, msg: string = UI.required) => {
    const v = d[k];
    if (typeof v === "string" && !v.trim()) e[k] = msg;
  };

  if (step === 0) {
    req("businessName");
    req("businessType", UI.chooseOne);
    if (d.businessType === OTHER) req("businessTypeOther");
    req("employees", UI.chooseOne);
    req("province");
    req("canton");
  }
  if (step === 1) {
    if (d.infoSources.length === 0) e.infoSources = UI.chooseAtLeastOne;
    req("credits", UI.chooseOne);
    req("reportHours", UI.chooseOne);
    req("monthlySales", UI.chooseOne);
  }
  if (step === 2) {
    if (d.pains.length === 0) e.pains = UI.chooseAtLeastOne;
    else if (d.pains.length > MAX_PAINS) e.pains = UI.tooManyPains;
    if (d.wantToKnow.trim().length < MIN_WANT_TO_KNOW) e.wantToKnow = UI.wantToKnowShort;
    req("urgency", UI.chooseOne);
    req("investment", UI.chooseOne);
  }
  if (step === 3) {
    req("fullName");
    req("role", UI.chooseOne);
    req("decisionMaker", UI.chooseOne);
    if (!isValidCrPhone(d.whatsapp)) e.whatsapp = UI.whatsappInvalid;
    if (!d.consent) e.consent = UI.consentRequired;
  }
  return e;
}

/** Largo máximo de cada campo de texto (igual que en el formulario). */
const MAX_LEN: Partial<Record<keyof LeadData, number>> = {
  businessName: 120,
  businessTypeOther: 80,
  province: 40,
  canton: 40,
  wantToKnow: 600,
  fullName: 100,
  whatsapp: 16,
  referredBy: 100,
};

/** Campos de opción única y la lista de valores permitidos. */
const SINGLE: Partial<Record<keyof LeadData, readonly string[]>> = {
  businessType: O.businessType,
  employees: O.employees,
  credits: O.credits,
  reportHours: O.reportHours,
  monthlySales: O.monthlySales,
  urgency: O.urgency,
  investment: O.investment,
  role: O.role,
  decisionMaker: O.decisionMaker,
};

/** Campos de varias opciones y la lista de valores permitidos. */
const MULTI = {
  infoSources: O.infoSources,
  pains: O.pains,
} as const;

/**
 * Para el servidor: convierte un JSON desconocido en un LeadData limpio,
 * solo con los campos conocidos y valores permitidos. Devuelve null si
 * algo no cumple las reglas.
 */
export function parseLead(input: unknown): LeadData | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  const d: LeadData = { ...emptyLead, infoSources: [], pains: [] };

  for (const key of Object.keys(emptyLead) as (keyof LeadData)[]) {
    const v = raw[key];
    if (key === "consent") {
      d.consent = v === true;
    } else if (key === "infoSources" || key === "pains") {
      if (!Array.isArray(v)) return null;
      const allowed: readonly string[] = MULTI[key];
      const list = [...new Set(v.filter((x): x is string => typeof x === "string"))];
      if (list.some((x) => !allowed.includes(x))) return null;
      d[key] = list;
    } else {
      if (v !== undefined && typeof v !== "string") return null;
      const s = (v ?? "").trim();
      const max = MAX_LEN[key];
      if (max && s.length > max) return null;
      const options = SINGLE[key];
      if (options && s && !options.includes(s)) return null;
      (d as Record<keyof LeadData, unknown>)[key] = s;
    }
  }

  if (d.businessType !== OTHER) d.businessTypeOther = "";
  d.whatsapp = normalizeCrPhone(d.whatsapp);

  for (let step = 0; step < formSteps.length; step++) {
    if (Object.keys(validateStep(step, d)).length > 0) return null;
  }
  return d;
}
