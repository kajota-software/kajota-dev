/**
 * Textos de la página /partners y opciones de su formulario.
 * Edite aquí el copy sin tocar los componentes.
 */

export const PARTNERS_FORM_ID = "registro";
export const PARTNERS_FORM_HREF = `#${PARTNERS_FORM_ID}`;
export const PARTNERS_CTA = "Quiero formar parte";

/** Comisiones por nivel. La de "Partner" es la que se guarda al registrarse. */
export const COMMISSION_START = 0.15;
export const COMMISSION_VIP = 0.4;

export const partnersNav = [
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Niveles", href: "#niveles" },
  { label: "A quién presentar", href: "#a-quien" },
  { label: "Preguntas", href: "#preguntas" },
];

export const partnersHero = {
  title: "¿Conoce un negocio que está perdiendo dinero? Preséntenoslo y gane.",
  subtitle:
    "Siempre hay alguien que conoce a alguien: un dueño que trabaja muchísimo, pero se le va el dinero por el desorden. Usted nos presenta, nosotros hacemos todo lo demás, y usted gana cuando el cliente paga.",
  secondaryCta: { label: "Ver cómo funciona", href: "#como-funciona" },
  trust: "No tiene que vender · No tiene que saber de tecnología · Sin ningún costo",
};

export const partnersSteps = {
  title: "Cómo funciona",
  subtitle: "Usted pone el contacto. Nosotros hacemos el resto.",
  steps: [
    {
      title: "Nos presenta",
      text: "Nos pasa el contacto del dueño por WhatsApp, o le cuenta de nosotros. Como le quede más cómodo.",
    },
    {
      title: "Nosotros lo visitamos",
      text: "Conversamos con el dueño, vemos qué le está fallando y le proponemos una solución. La venta la hacemos nosotros.",
    },
    {
      title: "Usted gana",
      text: "Cuando el cliente paga, usted recibe su comisión. Así de simple.",
    },
  ],
};

export const partnersLevels = {
  title: "Dos niveles de partner",
  subtitle: "Empieza ganando desde el primer cliente. Si se compromete, gana mucho más.",
  levels: [
    {
      name: "Partner",
      percent: "15%",
      tagline: "Para todos los que empiezan.",
      points: [
        "Gana el 15% de lo que paga cada cliente que nos presenta.",
        "Solo tiene que registrarse.",
        "No hay metas ni compromisos.",
      ],
      featured: false,
    },
    {
      name: "Partner VIP",
      percent: "40%",
      tagline: "Para quienes ya trajeron clientes y quieren seguir creciendo con nosotros.",
      points: [
        "Ya nos presentó al menos un cliente que pagó.",
        "Presenta negocios de forma constante.",
        "Cumple las reglas del programa y cuida la relación con sus contactos.",
      ],
      featured: true,
    },
  ],
  vipNote: "El nivel VIP no es automático: lo invitamos nosotros cuando cumple los requisitos.",
};

export const partnersBenefits = {
  title: "Por qué vale la pena",
  items: [
    {
      icon: "coins",
      title: "Una comisión que sí se nota",
      text: "Empieza con el 15% y puede llegar al 40% como partner VIP.",
    },
    {
      icon: "handshake",
      title: "No tiene que vender",
      text: "Usted solo nos presenta. La visita, la propuesta y el cierre los hacemos nosotros.",
    },
    {
      icon: "shield",
      title: "Queda bien con su contacto",
      text: "La primera visita es sin costo, la información se trata con confidencialidad y el cliente tiene garantía de 30 días.",
    },
    {
      icon: "eye",
      title: "Todo a la vista",
      text: "Cada mes le contamos por WhatsApp cómo van sus referidos y cuánto ha ganado.",
    },
  ],
} as const;

export const partnersFit = {
  who: {
    title: "¿A quién nos puede presentar?",
    intro: "A dueños de negocios de 10 a 100 empleados que, por ejemplo:",
    signals: [
      "Sienten que se les va el dinero y no saben por dónde.",
      "Hacen muchas cosas a mano y pierden tiempo.",
      "Dependen de estar encima de todo para que las cosas salgan.",
      "No saben con certeza cómo les está yendo.",
    ],
    exclusions:
      "No aplican: negocios muy pequeños que no llevan ningún registro, empresas grandes ni instituciones públicas.",
  },
  partners: {
    title: "¿Quién puede ser partner?",
    intro: "Cualquier persona que conozca y tenga la confianza de dueños de negocio. Por ejemplo:",
    chips: [
      "Contadores",
      "Asesores de negocio",
      "Vendedores y proveedores",
      "Gente de bancos y cooperativas",
      "Nuestros clientes",
    ],
  },
};

export const partnersRegister = {
  title: "Forme parte del programa",
  text: "Llene el formulario y le escribimos por WhatsApp en menos de 48 horas para explicarle todo y dejarlo registrado.",
  rulesTitle: "Reglas claras",
  rules: [
    "Se paga solo cuando el cliente paga.",
    "El negocio que nos presenta queda a su nombre durante 90 días.",
    "Usted presenta y nosotros vendemos.",
    "Todo queda en un acuerdo por escrito.",
  ],
};

export const partnersFaq = {
  title: "Preguntas frecuentes",
  items: [
    {
      q: "¿Tengo que saber de tecnología?",
      a: "No. Usted solo nos presenta al dueño. Nosotros le explicamos, lo visitamos y nos encargamos de todo lo técnico.",
    },
    {
      q: "¿Cómo sé que el negocio quedó a mi nombre?",
      a: "Cuando nos presenta un negocio, lo anotamos a su nombre y se lo confirmamos por WhatsApp. Además, cada mes le contamos cómo va cada uno.",
    },
    {
      q: "¿Cuándo y cómo me pagan?",
      a: "Por SINPE o transferencia, dentro de los 5 días hábiles después de que el cliente nos paga.",
    },
    {
      q: "¿Cómo llego a ser partner VIP?",
      a: "Primero tiene que haber traído al menos un cliente que pagó. Si además presenta negocios de forma constante y cumple las reglas del programa, lo invitamos al nivel VIP.",
    },
    {
      q: "¿Qué pasa si el negocio no compra?",
      a: "No pasa nada, y no le cuesta nada ni a usted ni al negocio: la primera visita es sin costo. Si el negocio decide comprar dentro de los 90 días, la comisión sigue siendo suya.",
    },
  ],
};

export const partnersFooterLinks = [
  ...partnersNav,
  { label: "Kajota Software", href: "/" },
];

/* ───────────── Formulario ───────────── */

export const PARTNER_OTHER = "Otro";

export const partnerOptions = {
  occupation: [
    "Contador o asesor",
    "Proveedor de software o POS",
    "Banca o cooperativa",
    "Dueño de negocio",
    "Cliente de Kajota",
    PARTNER_OTHER,
  ],
  networkSize: ["1 a 5", "6 a 20", "Más de 20"],
  sectors: [
    "Comercio y distribución",
    "Ferretería y construcción",
    "Agro e insumos",
    "Salud y clínicas",
    "Restaurantes",
    "Manufactura",
    "Servicios profesionales",
    PARTNER_OTHER,
  ],
  painAreas: [
    "Créditos y cobros",
    "Ventas",
    "Inventario",
    "Compras y gastos",
    "Equipo y tareas",
    "Reportes a mano",
  ],
  motivation: [
    "Un ingreso extra",
    "Ayudar a mis clientes",
    "Complementar mis servicios",
    PARTNER_OTHER,
  ],
} as const;

export const MOTIVATION_MIN = 10;
export const TEXT_MAX = 500;

export const partnerBlocks = {
  you: "Sus datos",
  network: "A quién conoce",
  why: "Por qué quiere ser partner",
} as const;

export const partnerLabels = {
  name: "Nombre completo",
  phone: "WhatsApp",
  phoneHint: "8 dígitos, por ejemplo 8888 8888.",
  email: "Correo",
  zone: "Zona donde trabaja",
  zonePlaceholder: "Por ejemplo: Turrialba, Cartago",
  occupation: "¿A qué se dedica?",
  occupationPlaceholder: "Elija una opción",
  company: "Empresa o despacho (opcional)",
  networkSize: "¿Con cuántos dueños de negocio tiene relación?",
  sectors: "Sectores",
  sectorsHint: "Marque todos los que apliquen.",
  painAreas: "Áreas que les cuestan más",
  painAreasHint: "Marque todas las que apliquen.",
  prospectNotes: "¿Ya tiene a alguien en mente? (opcional)",
  prospectNotesPlaceholder: "Por ejemplo: un amigo que tiene una ferretería y siente que pierde plata.",
  motivation: "¿Qué lo motiva?",
  motivationText: "Cuéntenos en una o dos líneas",
  acceptedRules: "Leí las reglas del programa y estoy de acuerdo.",
} as const;

export const partnerUi = {
  submit: "Enviar mi solicitud",
  sending: "Enviando…",
  submitNote: "Le contactamos por WhatsApp en menos de 48 horas.",
  errorSummary: "Revise los campos marcados para continuar.",
  submitError: "No pudimos enviar su solicitud. Revise su conexión e intente de nuevo.",
  rateLimited: "Recibimos varios intentos seguidos. Espere unos minutos e intente de nuevo.",
  required: "Este campo es obligatorio.",
  chooseOne: "Elija una opción.",
  chooseAtLeastOne: "Elija al menos una opción.",
  phoneInvalid: "Escriba un número de Costa Rica de 8 dígitos.",
  emailInvalid: "Escriba un correo válido, por ejemplo nombre@correo.com.",
  tooLong: (max: number) => `Use como máximo ${max} caracteres.`,
  motivationShort: `Cuéntenos un poco más (mínimo ${MOTIVATION_MIN} caracteres).`,
  rulesRequired: "Necesitamos que acepte las reglas del programa.",
  duplicate:
    "Ese WhatsApp ya está registrado como partner. Si necesita algo, escríbanos por WhatsApp y con gusto le ayudamos.",
  successTitle: (name: string) => `¡Gracias, ${name}!`,
  successText:
    "Recibimos su solicitud. Nos vamos a poner en contacto con usted por WhatsApp en menos de 48 horas.",
} as const;
