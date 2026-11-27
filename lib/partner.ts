/**
 * Reglas del formulario de partners, compartidas por el navegador y por el
 * servidor (app/api/partners/route.ts). Mismo esquema en los dos lados.
 */
import {
  MOTIVATION_MIN,
  TEXT_MAX,
  partnerOptions as O,
  partnerUi as UI,
} from "@/content/partners";
import { isValidCrPhone, normalizeCrPhone } from "@/lib/lead";

export type PartnerData = {
  name: string;
  phone: string;
  email: string;
  zone: string;
  occupation: string;
  company: string;
  networkSize: string;
  sectors: string[];
  painAreas: string[];
  prospectNotes: string;
  motivation: string;
  motivationText: string;
  acceptedRules: boolean;
};

export type PartnerErrors = Partial<Record<keyof PartnerData, string>>;

export const emptyPartner: PartnerData = {
  name: "",
  phone: "",
  email: "",
  zone: "",
  occupation: "",
  company: "",
  networkSize: "",
  sectors: [],
  painAreas: [],
  prospectNotes: "",
  motivation: "",
  motivationText: "",
  acceptedRules: false,
};

/** Largo máximo de cada campo de texto (igual que en el formulario). */
export const PARTNER_MAX_LEN = {
  name: 100,
  phone: 16,
  email: 120,
  zone: 80,
  company: 120,
  prospectNotes: TEXT_MAX,
  motivationText: TEXT_MAX,
} as const;

const SINGLE = {
  occupation: O.occupation,
  networkSize: O.networkSize,
  motivation: O.motivation,
} as const;

const MULTI = {
  sectors: O.sectors,
  painAreas: O.painAreas,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Validación completa. Devuelve los errores en el orden de los campos. */
export function validatePartner(d: PartnerData): PartnerErrors {
  const e: PartnerErrors = {};
  const text = (k: keyof typeof PARTNER_MAX_LEN, required: boolean) => {
    const v = (d[k] as string).trim();
    if (required && !v) e[k] = UI.required;
    else if (v.length > PARTNER_MAX_LEN[k]) e[k] = UI.tooLong(PARTNER_MAX_LEN[k]);
  };

  text("name", true);
  if (!isValidCrPhone(d.phone)) e.phone = UI.phoneInvalid;
  if (!d.email.trim()) e.email = UI.required;
  else if (d.email.trim().length > PARTNER_MAX_LEN.email || !EMAIL_RE.test(d.email.trim()))
    e.email = UI.emailInvalid;
  text("zone", true);
  if (!(O.occupation as readonly string[]).includes(d.occupation)) e.occupation = UI.chooseOne;
  text("company", false);

  if (!(O.networkSize as readonly string[]).includes(d.networkSize)) e.networkSize = UI.chooseOne;
  if (d.sectors.length === 0) e.sectors = UI.chooseAtLeastOne;
  if (d.painAreas.length === 0) e.painAreas = UI.chooseAtLeastOne;
  text("prospectNotes", false);

  if (!(O.motivation as readonly string[]).includes(d.motivation)) e.motivation = UI.chooseOne;
  const why = d.motivationText.trim();
  if (why.length < MOTIVATION_MIN) e.motivationText = UI.motivationShort;
  else if (why.length > TEXT_MAX) e.motivationText = UI.tooLong(TEXT_MAX);
  if (!d.acceptedRules) e.acceptedRules = UI.rulesRequired;
  return e;
}

/**
 * Para el servidor: convierte un JSON desconocido en un PartnerData limpio,
 * solo con los campos conocidos y valores permitidos. Devuelve null si algo
 * no cumple las reglas.
 */
export function parsePartner(input: unknown): PartnerData | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  const d: PartnerData = { ...emptyPartner, sectors: [], painAreas: [] };

  for (const key of Object.keys(emptyPartner) as (keyof PartnerData)[]) {
    const v = raw[key];
    if (key === "acceptedRules") {
      d.acceptedRules = v === true;
    } else if (key === "sectors" || key === "painAreas") {
      if (!Array.isArray(v)) return null;
      const allowed: readonly string[] = MULTI[key];
      const list = [...new Set(v.filter((x): x is string => typeof x === "string"))];
      if (list.some((x) => !allowed.includes(x))) return null;
      d[key] = list;
    } else {
      if (v !== undefined && typeof v !== "string") return null;
      const s = (v ?? "").trim();
      const options: readonly string[] | undefined = SINGLE[key as keyof typeof SINGLE];
      if (options && s && !options.includes(s)) return null;
      (d as Record<keyof PartnerData, unknown>)[key] = s;
    }
  }

  d.phone = normalizeCrPhone(d.phone);
  d.email = d.email.toLowerCase();
  if (Object.keys(validatePartner(d)).length > 0) return null;
  return d;
}

/** Formato de los códigos de partner y de ?ref=: "carlos-mora", "carlos-mora-2". */
export const REF_CODE_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const REF_CODE_MAX = 40;

export function isValidRefCode(value: unknown): value is string {
  return typeof value === "string" && value.length <= REF_CODE_MAX && REF_CODE_RE.test(value);
}

/** Base del código a partir del nombre: nombre + primer apellido, sin tildes. */
export function slugFromName(name: string): string {
  const slug = name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .join("-")
    .slice(0, 30)
    .replace(/-+$/, "");
  return slug || "partner";
}
