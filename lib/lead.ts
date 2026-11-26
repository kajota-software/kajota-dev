import { OTHER } from "@/content/form";
import { WHATSAPP_NUMBER } from "@/lib/config";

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

function formatCrPhone(value: string): string {
  const d = normalizeCrPhone(value);
  return `+506 ${d.slice(0, 4)} ${d.slice(4)}`;
}

export function buildWhatsAppMessage(d: LeadData): string {
  const type =
    d.businessType === OTHER && d.businessTypeOther.trim()
      ? `${OTHER}: ${d.businessTypeOther.trim()}`
      : d.businessType;

  const lines = [
    "Hola Kajota, quiero claridad en mi negocio. Estos son mis datos:",
    "",
    `*Negocio:* ${d.businessName.trim()}`,
    `*Tipo:* ${type}`,
    `*Empleados:* ${d.employees}`,
    `*Ubicación:* ${d.canton.trim()}, ${d.province.trim()}`,
    "",
    `*Hoy llevamos la información en:* ${d.infoSources.join(", ")}`,
    `*Créditos a clientes:* ${d.credits}`,
    `*Horas en reportes por semana:* ${d.reportHours}`,
    `*Ventas mensuales:* ${d.monthlySales}`,
    "",
    `*Lo que más nos cuesta:* ${d.pains.join(", ")}`,
    `*Lo que quiero saber:* ${d.wantToKnow.trim()}`,
    `*Urgencia:* ${d.urgency}`,
    `*Inversión razonable:* ${d.investment}`,
    "",
    `*Nombre:* ${d.fullName.trim()} (${d.role})`,
    `*Decide:* ${d.decisionMaker}`,
    `*WhatsApp:* ${formatCrPhone(d.whatsapp)}`,
  ];

  return lines.join("\n");
}

export function buildWhatsAppUrl(d: LeadData): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    buildWhatsAppMessage(d),
  )}`;
}

type Fbq = (action: "track", event: string, params?: Record<string, unknown>) => void;

/** Dispara el evento Lead del Pixel de Meta, si el Pixel está cargado. */
export function trackLead(): void {
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (typeof fbq === "function") fbq("track", "Lead");
}

/**
 * Puntaje interno para priorizar prospectos. NUNCA se muestra al usuario;
 * queda listo para enviarlo junto con los datos cuando exista una API.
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
 * No se espera la respuesta: WhatsApp se abre de inmediato y, gracias a
 * keepalive, el envío termina aunque el navegador cambie de página.
 * Si falla, el prospecto igual llega por WhatsApp.
 */
export function sendLead(d: LeadData, honeypot = ""): void {
  try {
    void fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...d, website: honeypot, source: window.location.href }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Nunca bloquear el paso a WhatsApp.
  }
}
