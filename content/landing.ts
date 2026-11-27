/**
 * Todos los textos de la página principal.
 * Edite aquí el copy sin tocar los componentes.
 * (La frase del CTA y las cifras de FitManage viven en lib/config.ts.)
 */
import { FITMANAGE } from "@/lib/config";

export const nav = [
  { label: "El problema", href: "#problema" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Preguntas", href: "#preguntas" },
];

export const hero = {
  title: "Deje de manejar su negocio a ciegas.",
  subtitle:
    "Unimos en un solo sistema la información que hoy tiene regada en cuadernos, Excel y WhatsApp, para que usted y su equipo sepan cómo va el negocio cuando lo necesiten.",
  secondaryCta: { label: "Ver cómo funciona", href: "#como-funciona" },
  trust: "Equipo costarricense · Sin cambiar su forma de trabajar",
};

/** Datos del mockup del hero. Son ficticios y se muestran como "Datos de ejemplo". */
export const heroMockup = {
  badge: "Datos de ejemplo",
  question: "¿Quién me debe con más de 30 días?",
  answerIntro: "3 clientes le deben ₡2.840.000 con más de 30 días:",
  rows: [
    { name: "Ferretería El Roble", days: "62 días", amount: "₡1.250.000" },
    { name: "Súper La Esquina", days: "45 días", amount: "₡980.000" },
    { name: "Soda Doña Mari", days: "33 días", amount: "₡610.000" },
  ],
  source: "Fuente: registro de créditos · ver detalle",
  kpis: [
    { label: "Por cobrar", value: "₡8,4 M", note: "12 clientes" },
    { label: "Ventas del mes", value: "₡21,6 M", note: "al día de hoy" },
    { label: "Parado en bodega", value: "₡3,1 M", note: "+60 días" },
  ],
};

export const problem = {
  title:
    "Trabaja duro todos los días. Pero cuando necesita un número, nadie lo tiene a mano.",
  external: {
    title: "Lo que pasa en el día a día",
    items: [
      "La información está regada en cuadernos, Excel, WhatsApp y sistemas que no se hablan entre sí.",
      "Los reportes se arman a mano, y cuando por fin están listos, ya van tarde.",
      "Los créditos se anotan en un cuaderno y dependen de la memoria de alguien.",
      "Cada área tiene su propio número, y ninguno coincide.",
    ],
  },
  internal: {
    title: "Cómo se siente",
    text: "La frustración de preguntar algo simple y esperar días por la respuesta. La incertidumbre de decidir por corazonada. Y esa sensación de trabajar muchísimo sin saber si de verdad alcanza.",
  },
  questions: {
    title: "¿Cuánto dura en responder estas preguntas?",
    items: [
      "¿Quién me debe y desde cuándo?",
      "¿Qué producto o cliente me deja más ganancia?",
      "¿Qué tengo parado en bodega?",
      "¿Quién me subió los precios?",
      "¿En qué se me está yendo el dinero?",
    ],
    footnote:
      "Si alguna le tomó más de un minuto, no es falta de esfuerzo. Es que la información no está junta.",
  },
  philosophical: "Un negocio que trabaja tan duro merece saber cómo le va.",
};

export const stakes = {
  title: "Lo que cuesta seguir así",
  subtitle:
    "No se nota de un día para otro. Se va acumulando, mes a mes, sin que nadie lo vea.",
  items: [
    {
      title: "Cobros que se pierden",
      text: "Créditos a los que nadie les da seguimiento hasta que ya es muy tarde para cobrarlos.",
    },
    {
      title: "Dinero parado en bodega",
      text: "Producto que ya pagó y no se mueve, mientras le falta justo lo que sí se vende.",
    },
    {
      title: "Decisiones que llegan tarde",
      text: "Cuando el reporte por fin aparece, la oportunidad ya pasó o el problema ya creció.",
    },
    {
      title: "Horas del equipo cuadrando números",
      text: "Gente buena copiando y armando reportes en vez de vender, atender o cobrar.",
    },
  ],
};

/**
 * Proyectos. Para agregar uno: copie un bloque, ponga la captura en
 * public/proyectos/ y ajuste el texto.
 */
export const projects = {
  title: "Proyectos",
  subtitle: "Algunas cosas que hemos construido y que hoy están funcionando.",
  items: [
    {
      name: "FitManage",
      url: FITMANAGE.url,
      domain: "fitmanage.app",
      category: "App de rutinas para gimnasios y entrenadores",
      text: `Nuestro propio software. Lo usan gimnasios y entrenadores en todo el país, con más de ${FITMANAGE.users} usuarios.`,
      image: "/proyectos/fitmanage.jpg",
    },
    {
      name: "Sloth Rent a Car",
      url: "https://slothrentacar.com",
      domain: "slothrentacar.com",
      category: "Alquiler de autos en Costa Rica",
      text: "Sitio con reservas por fecha y vehículo, en español e inglés, con entrega en Turrialba y el aeropuerto.",
      image: "/proyectos/slothrentacar.jpg",
    },
    {
      name: "Finca Buena Vista",
      url: "https://fincabuenavistaturrialba.com",
      domain: "fincabuenavistaturrialba.com",
      category: "Cabañas en Turrialba",
      text: "Sitio con consulta de disponibilidad y reservas de cabañas, en español e inglés.",
      image: "/proyectos/fincabuenavista.jpg",
    },
  ],
};

export const plan = {
  title: "Tres pasos para dejar de trabajar a ciegas",
  steps: [
    {
      title: "Cuéntenos de su negocio",
      text: "Llene el formulario de esta página. Toma 2 minutos y nos dice qué le está costando más.",
    },
    {
      title: "Lo visitamos y entendemos cómo trabaja",
      text: "Vamos a su negocio, vemos dónde está su información y cómo la usa su equipo hoy.",
    },
    {
      title: "Construimos su sistema y su equipo lo usa",
      text: "En unos 30 días queda funcionando. Después seguimos con usted con una mensualidad, para que el sistema crezca con el negocio.",
    },
  ],
};

export const areas = {
  title: "Pregunte como le preguntaría a su mano derecha",
  subtitle:
    "En palabras simples. La respuesta sale de los registros de su propio negocio, y siempre puede ver de dónde vino cada cifra.",
  items: [
    { title: "Créditos y cobros", question: "¿Quién me debe con más de 30 días?" },
    { title: "Inventario", question: "¿Qué productos no se han movido en dos meses?" },
    { title: "Ventas y márgenes", question: "¿Qué cliente me dejó más ganancia este mes?" },
    { title: "Compras y proveedores", question: "¿Qué proveedor me subió los precios este año?" },
    { title: "Gastos", question: "¿En qué se nos fue más plata este trimestre?" },
    {
      title: "Equipo y accesos por rol",
      question: "¿Cuánto vendió cada vendedor esta semana?",
      note: "Cada persona ve solo lo que le corresponde.",
    },
  ] as { title: string; question: string; note?: string }[],
};

/** Franjas de video en parallax (ver components/ParallaxBand.tsx). */
export const parallax = {
  afterProblem: {
    video: "https://res.cloudinary.com/dv1klrgdi/video/upload/v1795740730/kajota-parallax-1_pdsx2m.mp4",
    poster: "https://res.cloudinary.com/dv1klrgdi/image/upload/v1795740730/kajota-parallax-1-poster_al0thx.jpg",
    text: "Cada día sin números claros es una decisión tomada a ciegas.",
  },
  beforeForm: {
    video: "https://res.cloudinary.com/dv1klrgdi/video/upload/v1795740730/kajota-parallax-2_mt7qcn.mp4",
    poster: "https://res.cloudinary.com/dv1klrgdi/image/upload/v1795740730/kajota-parallax-2-poster_jilqo2.jpg",
    text: "La claridad de su negocio empieza con una conversación.",
  },
};

export const transformation = {
  title: "De manejar a ciegas a decidir con claridad",
  image: {
    src: "https://res.cloudinary.com/dv1klrgdi/image/upload/v1795740730/kajota-ejecutivo-vertical_eko2p2.jpg",
    alt: "Empresario sonriente hablando por teléfono en su escritorio, con sus notas al lado.",
  },
  before: {
    title: "Antes",
    items: [
      "Pide un número y llega días después.",
      "Los créditos dependen del cuaderno y de la memoria.",
      "Cada área tiene su propia versión de las cifras.",
      "Se compra por corazonada.",
      "El equipo pierde horas cuadrando reportes.",
      "Termina el mes sin saber si alcanzó.",
    ],
  },
  after: {
    title: "Después",
    items: [
      "Pregunta y tiene la respuesta en segundos.",
      "Sabe quién le debe, cuánto y desde cuándo.",
      "Todo el negocio trabaja con el mismo número.",
      "Compra lo que se vende y suelta lo que está parado.",
      "El equipo usa ese tiempo en vender, atender y cobrar.",
      "Sabe cómo va el negocio cuando lo necesita, y duerme más tranquilo.",
    ],
  },
};

export const fit = {
  title: "Para quién es, y para quién no",
  yes: {
    title: "Es para usted si…",
    items: [
      "Tiene empleados y varias áreas trabajando a la vez.",
      "Maneja créditos a clientes, inventario o ambos.",
      "Ya lleva registros, aunque sea en cuaderno o Excel.",
      "Quiere que su equipo consulte la información sin depender de usted.",
    ],
  },
  no: {
    title: "No es para usted si…",
    items: [
      "Todavía no lleva ningún registro del negocio.",
      "Es una empresa grande con su propio equipo de datos.",
      "Busca a alguien que solo le explique los números, sin una herramienta que se quede funcionando.",
    ],
  },
};

export const faq = {
  title: "Lo que nos preguntan antes de empezar",
  items: [
    {
      q: "No tengo tiempo para esto.",
      a: "Lo entendemos, y justamente por eso existe. Le pedimos una visita y algunas conversaciones cortas. El trabajo pesado lo hacemos nosotros, y su equipo sigue trabajando como siempre mientras construimos.",
    },
    {
      q: "Mis datos están desordenados.",
      a: "Es lo más normal, y es el punto de partida. En la visita vemos dónde está cada cosa y nosotros nos encargamos de unirla y ordenarla. No tiene que arreglar nada antes.",
    },
    {
      q: "No confío en la IA.",
      a: "Hace bien en preguntar. La IA solo le ayuda a hacer la pregunta en palabras simples. Las cifras salen siempre de los registros de su negocio, y cada respuesta muestra de dónde viene para que la pueda revisar.",
    },
    {
      q: "¿Qué pasa con mi información?",
      a: "Su información es suya y la tratamos con total confidencialidad. Cada persona de su equipo entra con su propio usuario y ve solo lo que le corresponde según su rol: el vendedor ve sus ventas, el dueño ve todo.",
    },
    {
      q: "Ya tengo un sistema o un Excel.",
      a: "Perfecto, no tiene que botarlo. Lo conectamos con lo demás para que todo se hable entre sí. La idea no es cambiar su forma de trabajar, sino juntar lo que ya tiene.",
    },
    {
      q: "¿Lo puedo hacer yo con ChatGPT?",
      a: "Puede probar, pero ChatGPT no conoce sus registros, no está conectado a sus cuadernos ni a su sistema, y puede inventar cifras. Nosotros construimos un sistema conectado a su información real, con accesos para su equipo, y lo dejamos funcionando.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "Depende del negocio: cuántas áreas tiene, dónde está su información y qué quiere consultar. Por eso lo definimos después de la visita. El modelo es una implementación de unos 30 días más una mensualidad.",
    },
  ],
};

export const formSection = {
  title: "Cuéntenos de su negocio",
  subtitle: "Toma 2 minutos. Con esto llegamos a la visita sabiendo cómo ayudarle.",
};

export const finalCta = {
  title: "Su negocio merece saber cómo le va.",
  text: "Cuéntenos de su negocio y coordinamos una visita, sin cambiar su forma de trabajar.",
};

export const footer = {
  tagline: "Sistemas a la medida con IA para negocios que quieren claridad.",
  madeIn: "Hecho en Turrialba, Costa Rica",
};
