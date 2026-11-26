
export type LeadData = {
  // Paso 1
  businessName: string;
  businessType: string;
  businessTypeOther: string;
  employees: string;
  province: string;
  canton: string;
  // Paso 2
  infoSources: string[];
  credits: string;
  reportHours: string;
  monthlySales: string;
  // Paso 3
  pains: string[];
  wantToKnow: string;
  urgency: string;
  investment: string;
  // Paso 4
  fullName: string;
  role: string;
  decisionMaker: string;
  whatsapp: string;
  consent: boolean;
};

export const emptyLead: LeadData = {
  businessName: "",
  businessType: "",
  businessTypeOther: "",
  employees: "",
  province: "",
  canton: "",
  infoSources: [],
  credits: "",
  reportHours: "",
  monthlySales: "",
  pains: [],
  wantToKnow: "",
  urgency: "",
  investment: "",
  fullName: "",
  role: "",
  decisionMaker: "",
  whatsapp: "",
  consent: false,
};

/** Deja solo los 8 dígitos locales (acepta "+506", espacios y guiones). */
export function normalizeCrPhone(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("506")) digits = digits.slice(3);
  return digits;
}

/** Número de Costa Rica válido: 8 dígitos, empezando en 2, 4, 5, 6, 7 u 8. */
export function isValidCrPhone(value: string): boolean {
  return /^[245678]\d{7}$/.test(normalizeCrPhone(value));
}

/** Formato para mostrar: "+506 8888 8888". */
export function formatCrPhone(value: string): string {
  const d = normalizeCrPhone(value);
  return `+506 ${d.slice(0, 4)} ${d.slice(4)}`;
}

type Fbq = (action: "track", event: string, params?: Record<string, unknown>) => void;

/** Dispara el evento Lead del Pixel de Meta, si el Pixel está cargado. */
export function trackLead(): void {
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (typeof fbq === "function") fbq("track", "Lead");
}

/**
 * Puntaje interno para priorizar prospectos. NUNCA se muestra al usuario;
 * se guarda junto con el prospecto en MongoDB.
 */
export function scoreLead(d: LeadData): number {
  let score = 0;
  if (["16–50", "51–100", "Más de 100"].includes(d.employees)) score += 2;
  else if (d.employees === "6–15") score += 1;
  if (d.credits === "Sí, muchos") score += 2;
  else if (d.credits === "Algunos") score += 1;
  if (["6–10", "Más de 10"].includes(d.reportHours)) score += 2;
  if (d.urgency === "Este mes") score += 3;
  else if (d.urgency === "En los próximos 3 meses") score += 2;
  if (["$1.500–3.000", "Más de $3.000"].includes(d.investment)) score += 3;
  else if (d.investment === "$500–1.500") score += 1;
  if (d.decisionMaker !== "Otra persona") score += 1;
  return score;
}

/**
 * Guarda el prospecto en MongoDB a través de app/api/lead/route.ts.
 * Devuelve true solo si el servidor confirmó que quedó guardado.
 */
export async function sendLead(d: LeadData, honeypot = ""): Promise<boolean> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...d, website: honeypot, source: window.location.href }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
