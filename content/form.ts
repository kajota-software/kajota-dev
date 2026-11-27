/**
 * Preguntas y opciones del formulario de diagnóstico.
 * Edite aquí los textos; la lógica está en components/form/DiagnosticForm.tsx.
 */

export const OTHER = "Otro";

export const formOptions = {
  businessType: [
    "Comercio o almacén",
    "Distribuidora o mayorista",
    "Clínica o servicios de salud",
    "Restaurante u hospedaje",
    "Servicios profesionales",
    "Agro o manufactura",
    OTHER,
  ],
  employees: ["1–5", "6–15", "16–50", "51–100", "Más de 100"],
  infoSources: [
    "Cuaderno o papel",
    "Excel",
    "Sistema de facturación o punto de venta",
    "Sistema administrativo o ERP",
    "Lo lleva el contador",
    "WhatsApp",
    OTHER,
  ],
  credits: ["Sí, muchos", "Algunos", "No"],
  reportHours: ["0–2", "3–5", "6–10", "Más de 10"],
  monthlySales: [
    "Menos de ₡5 millones",
    "₡5–20 millones",
    "₡20–60 millones",
    "Más de ₡60 millones",
    "Prefiero no decir",
  ],
  pains: [
    "Cobrar y controlar créditos",
    "Saber qué tengo en inventario",
    "Saber qué me deja ganancia",
    "Controlar compras y proveedores",
    "Reportes hechos a mano",
    "Información regada en varios lugares",
    "Control del equipo",
  ],
  urgency: ["Este mes", "En los próximos 3 meses", "Solo estoy explorando"],
  investment: [
    "Menos de $500",
    "$500–1.500",
    "$1.500–3.000",
    "Más de $3.000",
    "Todavía no sé",
  ],
  role: ["Dueño", "Socio", "Gerente o administrador", "Contador", OTHER],
  decisionMaker: ["Yo", "Yo con un socio", "Otra persona"],
} as const;

export const MAX_PAINS = 3;
export const MIN_WANT_TO_KNOW = 15;

export const formSteps = [
  { title: "Su negocio" },
  { title: "Cómo trabaja hoy" },
  { title: "Lo que quiere resolver" },
  { title: "Contacto" },
  { title: "Revisar" },
] as const;

/** Pasos con campos (el último paso es el resumen). */
export const FIELD_STEPS = formSteps.length - 1;

export const formLabels = {
  businessName: "Nombre del negocio",
  businessType: "Tipo de negocio",
  businessTypeOther: "¿Qué tipo de negocio?",
  employees: "Cantidad de empleados",
  province: "Provincia",
  canton: "Cantón",
  infoSources: "¿Dónde lleva hoy la información?",
  infoSourcesHint: "Marque todas las que apliquen.",
  credits: "¿Maneja créditos a clientes?",
  reportHours:
    "Horas por semana que su equipo dedica a armar reportes o cuadrar números",
  monthlySales: "Ventas mensuales aproximadas",
  pains: "¿Qué le cuesta más hoy?",
  painsHint: `Elija hasta ${MAX_PAINS}.`,
  wantToKnow: "¿Qué le gustaría saber de su negocio que hoy le cuesta conseguir?",
  wantToKnowPlaceholder:
    "Por ejemplo: cuánto me deben en total y quién está más atrasado.",
  urgency: "¿Qué tan pronto quiere resolverlo?",
  investment:
    "Si el sistema le resuelve esto, ¿qué inversión le parecería razonable?",
  fullName: "Nombre completo",
  role: "Cargo",
  decisionMaker: "¿Quién toma la decisión?",
  whatsapp: "WhatsApp",
  whatsappHint: "8 dígitos, por ejemplo 8888 8888.",
  referredBy: "¿Alguien le recomendó Kajota?",
  referredByHint: "Opcional. Escriba el nombre de la persona.",
  consent: "Acepto que Kajota Software me contacte para coordinar una visita.",
} as const;

export const formUi = {
  next: "Siguiente",
  back: "Atrás",
  submit: "Enviar información",
  sending: "Enviando…",
  backToReview: "Guardar y volver al resumen",
  edit: "Editar",
  reviewIntro: "Revise que todo esté correcto. Si algo cambió, toque Editar.",
  submitError:
    "No pudimos enviar su información. Revise su conexión e intente de nuevo.",
  stepOf: (n: number, total: number) => `Paso ${n} de ${total}`,
  errorSummary: "Revise los campos marcados para continuar.",
  required: "Este campo es obligatorio.",
  chooseOne: "Elija una opción.",
  chooseAtLeastOne: "Elija al menos una opción.",
  tooManyPains: `Elija como máximo ${MAX_PAINS}.`,
  wantToKnowShort: `Cuéntenos un poco más (mínimo ${MIN_WANT_TO_KNOW} caracteres).`,
  whatsappInvalid: "Escriba un número de Costa Rica de 8 dígitos.",
  consentRequired: "Necesitamos su permiso para contactarle.",
  successTitle: (name: string) => `¡Gracias, ${name}!`,
  successText: "Recibimos su información.",
  successContact: (phone: string) =>
    `Nos pondremos en contacto con usted al ${phone} para coordinar la visita.`,
} as const;
