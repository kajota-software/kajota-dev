/**
 * Constantes generales del sitio.
 * Cambie aquí la frase del CTA, el número de WhatsApp y las cifras de FitManage.
 */

/** Frase única de TODOS los botones de llamada a la acción. */
export const CTA_TEXT = "Quiero claridad en mi negocio";

/** Ancla del formulario de diagnóstico. Todos los CTA bajan aquí. */
export const FORM_ID = "diagnostico";
export const FORM_HREF = `#${FORM_ID}`;

/**
 * Número de WhatsApp (código de país + número, sin "+" ni espacios).
 * Se puede sobrescribir con la variable de entorno NEXT_PUBLIC_WHATSAPP_NUMBER.
 */
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "50685112743";

/** ID del Pixel de Meta. Si no existe, no se carga ni se dispara nada. */
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";

/** URL pública del sitio (para SEO y Open Graph). */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://kajota.dev";

export const SITE_NAME = "Kajota Software";

/** Prueba de autoridad: cifras reales de FitManage. Edítelas cuando crezcan. */
export const FITMANAGE = {
  name: "FitManage",
  url: "https://fitmanage.app",
  users: "10.000",
} as const;
