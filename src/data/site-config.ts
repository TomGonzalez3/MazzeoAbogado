export type PracticeAreaId = "transito" | "art" | "laboral" | "sucesiones";

export interface PracticeArea {
  id: PracticeAreaId;
  shortTitle: string;
  title: string;
  eyebrow: string;
  summary: string;
  situationTitle: string;
  shortSummary: string;
  situations: string[];
  ctaLabel: string;
  whatsappPrefill: string;
  iconName: "car" | "hard-hat" | "briefcase" | "scroll-text";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  shortTitle?: string;
  shortDescription?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  caseType: string;
  quote: string;
}

export type TrustPillarIcon = "map-pin" | "user-check" | "clock" | "shield-check";

export interface TrustPillar {
  id: string;
  iconName: TrustPillarIcon;
  title: string;
  description: string;
}

export const siteConfig = {
  brand: {
    name: "Ezequiel Mazzeo",
    shortName: "MAZZEO",
    titleSuffix: "Abogado",
    fullTitle: "Ezequiel Mazzeo | Abogado",
    instagramHandle: "@abogadomazzeo",
    instagramUrl: "https://www.instagram.com/abogadomazzeo/",
    jurisdiction: "CABA y Provincia de Buenos Aires",
    jurisdictionShort: "CABA · PBA",
    whatsappNumber: "5491100000000",
    whatsappDisplay: "+54 9 11 0000-0000",
    email: "consultas@estudiomazzeo.com.ar",
    hours: "Lunes a Viernes de 9:00 a 18:30 hs · Modalidad presencial y online",
    credentials: {
      cpacf: "Matrícula CPACF (A confirmar)",
      pba: "Matrícula Colegio PBA (A confirmar)",
      note: "Atención directa con el Dr. Mazzeo en cada etapa del expediente.",
    },
  },
  images: {
    heroLawyer: "/images/hero-lawyer.png",
    heroTexture: "/images/hero-texture-justice.png",
    aboutTribunales: "/images/about-tribunales.png",
  },
  hero: {
    badge: "CABA y Provincia de Buenos Aires · Atención Directa",
    title: "Defensa legal clara y directa para tu caso.",
    subtitle:
      "Accidentes de Tránsito, ART, Derecho Laboral y Sucesiones. Hablás directo con el Dr. Ezequiel Mazzeo, sin intermediarios.",
    primaryCta: "Consultar por WhatsApp",
    primaryWhatsappPrefill: "Hola Dr. Mazzeo, quisiera realizar una consulta legal.",
    secondaryCta: "Ver áreas",
    trustLine:
      "Atención directa · Respuesta en el día · Primera consulta sin costo",
  },
  trustPillars: [
    {
      id: "jurisdiccion",
      iconName: "map-pin",
      title: "Jurisdicción CABA y PBA",
      description:
        "Litigio y asesoramiento en la Ciudad de Buenos Aires y en toda la Provincia de Buenos Aires.",
    },
    {
      id: "trato-directo",
      iconName: "user-check",
      title: "Trato directo sin intermediarios",
      description:
        "Hablás siempre con el Dr. Mazzeo: no hay gestores ni estudios impersonales de por medio.",
    },
    {
      id: "respuesta-agil",
      iconName: "clock",
      title: "Respuesta ágil por WhatsApp",
      description:
        "Consultas y novedades del expediente por un canal directo, con respuestas en el día.",
    },
    {
      id: "honorarios-claros",
      iconName: "shield-check",
      title: "Claridad en honorarios y plazos",
      description:
        "Antes de avanzar sabés cuánto cuesta, qué plazos manejamos y qué podés esperar de tu caso.",
    },
  ] as TrustPillar[],
  about: {
    eyebrow: "Sobre mí",
    title: "Cercanía, estrategia y respaldo jurídico.",
    compactTitle: "Trato directo, sin vueltas ni gestores.",
    compactBio:
      "Atiendo personalmente cada caso, sin gestores ni intermediarios. Te explico qué opciones tenés en palabras simples y qué conviene a tus intereses. Después impulso el reclamo con seguimiento real, para que sepas siempre en qué etapa está tu expediente.",
    lead: "Soy Ezequiel Mazzeo, abogado dedicado a acompañar a personas y familias en momentos donde necesitás respuestas concretas y un profesional presente.",
    paragraphs: [
      "Trabajo de manera directa con cada cliente, sin capas de intermediarios ni respuestas armadas. Mi objetivo es que entiendas en qué situación legal estás, qué opciones tenés y cuál conviene a tus intereses, explicado en palabras simples y sin tecnicismos innecesarios. Esa claridad es la base de cualquier estrategia seria: si comprendés tu caso, podés tomar decisiones con tranquilidad.",
      "Cada expediente se arma con un plan concreto: qué documentación reunir, qué pasos seguir y en qué plazos. Después impulso el reclamo con seguimiento permanente, ya sea en una negociación extrajudicial o en sede judicial, y te informo cada avance. Atiendo en CABA y en la Provincia de Buenos Aires, de forma presencial o virtual, para que la distancia nunca sea un obstáculo para defender tus derechos.",
    ],
    highlights: [
      "Atención directa con el abogado titular",
      "Seguimiento permanente por WhatsApp y reuniones virtuales",
      "Actuación en Ciudad Autónoma y Provincia de Buenos Aires",
    ],
  },
  practiceAreas: [
    {
      id: "transito",
      shortTitle: "Tránsito",
      title: "Accidentes de Tránsito",
      eyebrow: "Área de práctica",
      summary:
        "Si sufriste un choque como conductor, peatón o pasajero, reclamo los daños materiales, las lesiones y los gastos que nadie te devuelve.",
      situationTitle: "Tuve un choque",
      shortSummary:
        "Reclamos por daños, lesiones y gastos tras un siniestro.",
      situations: [
        "Chocaste con tu auto, moto o bicicleta y la aseguradora no te responde.",
        "Sufriste lesiones en un siniestro y necesitás que se reconozcan los gastos médicos.",
        "Te ofrecen un acuerdo rápido que no cubre los daños reales del vehículo.",
        "El otro conductor no tiene seguro o se dio a la fuga y no sabés cómo seguir.",
      ],
      ctaLabel: "Consultar por Tránsito",
      whatsappPrefill:
        "Hola Dr. Mazzeo, tuve un accidente de tránsito y quisiera consultar mi caso.",
      iconName: "car",
    },
    {
      id: "art",
      shortTitle: "ART",
      title: "ART y Accidentes Laborales",
      eyebrow: "Área de práctica",
      summary:
        "Reclamo ante la ART por accidentes de trabajo y enfermedades profesionales, incluidas las secuelas y la incapacidad que no te reconocen.",
      situationTitle: "Me lesioné trabajando",
      shortSummary:
        "Reclamos ante la ART por lesiones e incapacidad laboral.",
      situations: [
        "Sufriste un accidente en tu lugar de trabajo y la ART te dio el alta sin revisar las secuelas.",
        "Te derivan de una consulta a otra y todavía no tenés respuesta sobre tu incapacidad.",
        "Te diagnosticaron una enfermedad profesional y no sabés si corresponde reclamo.",
        "La ART rechazó la cobertura o te ofreció una indemnización que no refleja tu lesión.",
      ],
      ctaLabel: "Consultar por ART",
      whatsappPrefill:
        "Hola Dr. Mazzeo, tuve un accidente laboral y necesito asesoramiento con la ART.",
      iconName: "hard-hat",
    },
    {
      id: "laboral",
      shortTitle: "Laboral",
      title: "Derecho Laboral",
      eyebrow: "Área de práctica",
      summary:
        "Defiendo a trabajadores en despidos, liquidaciones, trabajo no registrado y conflictos con el empleador, en la etapa previa y en el juicio.",
      situationTitle: "Me despidieron",
      shortSummary:
        "Defensa por despidos, liquidaciones y trabajo no registrado.",
      situations: [
        "Te despidieron y la liquidación final no coincide con lo que te corresponde.",
        "Trabajás en negro o con parte del sueldo sin registrar y querés regularizar tu situación.",
        "Padecés acoso, maltrato o cambios de tareas que perjudican tu salud laboral.",
        "La patronal no te paga horas extras, comisiones o adeuda aportes.",
      ],
      ctaLabel: "Consultar por Laboral",
      whatsappPrefill:
        "Hola Dr. Mazzeo, tengo un conflicto laboral y quisiera una consulta.",
      iconName: "briefcase",
    },
    {
      id: "sucesiones",
      shortTitle: "Sucesiones",
      title: "Sucesiones",
      eyebrow: "Área de práctica",
      summary:
        "Inicio y tramitación de sucesiones en CABA y Provincia de Buenos Aires, para ordenar la herencia y poder disponer de los bienes con seguridad jurídica.",
      situationTitle: "Necesito una sucesión",
      shortSummary: "Trámites de sucesión y herencia en CABA y PBA.",
      situations: [
        "Falleció un familiar y no sabés cómo iniciar la sucesión ni por dónde empezar.",
        "Necesitás vender o transferir un inmueble que todavía figura a nombre del fallecido.",
        "Hay herederos en distintas provincias y querés ordenar el trámite sin viajes innecesarios.",
        "Existen diferencias entre los herederos y preferís acordar antes de llegar a un conflicto judicial.",
      ],
      ctaLabel: "Consultar por Sucesiones",
      whatsappPrefill:
        "Hola Dr. Mazzeo, necesito iniciar o continuar una sucesión.",
      iconName: "scroll-text",
    },
  ] as PracticeArea[],
  processSteps: [
    {
      number: "01",
      title: "Contanos tu situación",
      shortTitle: "Me contás tu caso",
      shortDescription:
        "Escuchamos los hechos y evaluamos si el reclamo es viable.",
      description:
        "En una primera conversación nos contás qué pasó. Escuchamos los hechos, revisamos la documentación disponible y te damos una evaluación inicial clara sobre si existe un reclamo viable.",
    },
    {
      number: "02",
      title: "Estrategia y documentación",
      shortTitle: "Definimos estrategia",
      shortDescription:
        "Armamos la hoja de ruta, las pruebas y los plazos.",
      description:
        "Definimos una hoja de ruta: qué pruebas reunir, qué pasos seguir y qué plazos aplican. Antes de avanzar te explicamos los honorarios de forma transparente, sin sorpresas.",
    },
    {
      number: "03",
      title: "Gestión y seguimiento directo",
      shortTitle: "Impulsamos y seguimos",
      shortDescription:
        "Gestionamos el reclamo y te informamos cada avance.",
      description:
        "Impulsamos el reclamo extrajudicial o judicial y te informamos cada avance. Tenés un canal directo para tus dudas y sabés siempre en qué etapa está tu caso.",
    },
  ] as ProcessStep[],
  faqs: [
    {
      id: "costo-consulta",
      question: "¿La primera consulta tiene costo?",
      answer:
        "La primera consulta de evaluación no tiene costo. En esa instancia escuchamos tu caso, revisamos la documentación que tengas y te decimos con honestidad si hay un reclamo viable. Si decidís avanzar, te explicamos los honorarios antes de firmar cualquier acuerdo.",
    },
    {
      id: "cobertura-geografica",
      question: "¿Atendés en toda CABA y la Provincia de Buenos Aires?",
      answer:
        "Sí. Trabajo en la Ciudad Autónoma de Buenos Aires y en los departamentos judiciales de la Provincia de Buenos Aires. Si tu caso corresponde a otra jurisdicción, te lo informamos en la primera consulta para que puedas decidir con claridad.",
    },
    {
      id: "modalidad-online",
      question: "¿Puedo hacer la consulta de forma virtual?",
      answer:
        "Sí. Las reuniones pueden ser presenciales o por videollamada, y el seguimiento del expediente se hace por WhatsApp y correo electrónico. Muchos clientes resuelven todo el trámite sin tener que viajar, incluso si viven en el interior de la provincia.",
    },
    {
      id: "documentacion-accidente",
      question: "¿Qué documentación necesito para un reclamo por accidente?",
      answer:
        "Lo básico es el acta o denuncia policial, los datos del otro vehículo y su seguro, las fotos del siniestro y la documentación médica de la atención recibida. Si te falta algo, no es un impedimento para consultar: te ayudamos a reunir lo que haga falta.",
    },
    {
      id: "honorarios",
      question: "¿Cómo se cobran los honorarios?",
      answer:
        "En los reclamos indemnizatorios se trabaja con honorarios de éxito, que se calculan sobre el monto que se obtiene y se informan por escrito antes de iniciar. En los trámites de sucesión se pacta un honorario fijo según la complejidad del caso. Nunca hay costos ocultos.",
    },
    {
      id: "plazo-sucesion",
      question: "¿Cuánto demora una sucesión?",
      answer:
        "Depende de si es una sucesión simple o si hay bienes, herederos en distintas jurisdicciones o conflictos entre las partes. Una sucesión sin controversias en CABA suele resolverse en algunos meses, mientras que los casos con conflicto pueden extenderse más. En la consulta te damos un plazo estimado para tu situación concreta.",
    },
  ] as FaqItem[],
  testimonials: {
    enabled: false,
    title: "Experiencias de clientes",
    items: [] as TestimonialItem[],
  },
  sections: {
    trustBar: false,
    fullProcess: false,
    fullAbout: false,
    fullFaq: false,
  },
} as const;

export function hasConfirmedCredential(value: string): boolean {
  return Boolean(value.trim()) && !/a confirmar/i.test(value);
}

export function buildWhatsAppUrl(message: string): string {
  const digits = siteConfig.brand.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
