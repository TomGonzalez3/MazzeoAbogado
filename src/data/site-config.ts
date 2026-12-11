export type PracticeAreaId = "transito" | "art" | "laboral" | "sucesiones";

export interface PracticeArea {
  id: PracticeAreaId;
  shortTitle: string;
  title: string;
  summary: string;
  situations: string[];
  whatsappPrefill: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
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
    whatsappNumber: "5491163517511",
    whatsappDisplay: "+54 9 11 6351-7511",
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
    heroLawyerCutout: "/images/hero-lawyer-cutout.png",
    // Lighter derivatives for mobile only. The desktop keeps the PNG originals.
    heroLawyerCutoutMobile: "/images/hero-lawyer-cutout-mobile.webp",
    aboutTribunalesMobile: "/images/about-tribunales-mobile.webp",
    aboutLawyerOffice: "",
    heroTexture: "/images/hero-texture-justice.png",
    aboutTribunales: "/images/about-tribunales.png",
  },
  hero: {
    title: "Asesoramiento legal directo en accidentes, trabajo y sucesiones.",
    subtitle:
      "Accidentes de tránsito, reclamos ante la ART, conflictos laborales y sucesiones. Hablás con el Dr. Ezequiel Mazzeo desde la primera consulta.",
    primaryWhatsappPrefill: "Hola Dr. Mazzeo, quisiera realizar una consulta legal.",
  },
  about: {
    showOfficePhoto: false,
    compactBio:
      "Atiendo cada expediente en CABA y Provincia de Buenos Aires. En cada consulta te digo qué documentación necesitás reunir, cómo se inicia el reclamo y qué plazos manejamos. Si hay audiencia o movimiento en el expediente, te aviso por WhatsApp.",
    lead:
      "Soy Ezequiel Mazzeo, abogado. Acompaño a personas y familias en accidentes de tránsito, reclamos laborales y sucesiones, siempre con trato directo.",
  },
  practiceAreas: [
    {
      id: "transito",
      shortTitle: "Tránsito",
      title: "Accidentes de Tránsito",
      summary:
        "Si sufriste un choque como conductor, peatón o pasajero, reclamo los daños materiales, las lesiones y los gastos médicos.",
      situations: [
        "Chocaste con tu auto, moto o bicicleta y la aseguradora no te responde.",
        "Sufriste lesiones en un siniestro y necesitás que se reconozcan los gastos médicos.",
        "Te ofrecen un acuerdo rápido que no cubre los daños reales del vehículo.",
        "El otro conductor no tiene seguro o se dio a la fuga y no sabés cómo seguir.",
      ],
      whatsappPrefill:
        "Hola Dr. Mazzeo, tuve un accidente de tránsito y quisiera consultar mi caso.",
    },
    {
      id: "art",
      shortTitle: "ART",
      title: "ART y Accidentes Laborales",
      summary:
        "Reclamo ante la ART por accidentes de trabajo y enfermedades profesionales, incluidas las secuelas y la incapacidad.",
      situations: [
        "Sufriste un accidente en tu lugar de trabajo y la ART te dio el alta sin revisar las secuelas.",
        "Te derivan de una consulta a otra y todavía no tenés respuesta sobre tu incapacidad.",
        "Te diagnosticaron una enfermedad profesional y no sabés si corresponde reclamo.",
        "La ART rechazó la cobertura o te ofreció una indemnización que no refleja tu lesión.",
      ],
      whatsappPrefill:
        "Hola Dr. Mazzeo, tuve un accidente laboral y necesito asesoramiento con la ART.",
    },
    {
      id: "laboral",
      shortTitle: "Laboral",
      title: "Derecho Laboral",
      summary:
        "Defiendo a trabajadores en despidos, liquidaciones, trabajo no registrado y conflictos con el empleador, en la etapa previa y en el juicio.",
      situations: [
        "Te despidieron y la liquidación final no coincide con lo que te corresponde.",
        "Trabajás en negro o con parte del sueldo sin registrar y querés regularizar tu situación.",
        "Padecés acoso, maltrato o cambios de tareas que perjudican tu salud laboral.",
        "La patronal no te paga horas extras, comisiones o adeuda aportes.",
      ],
      whatsappPrefill:
        "Hola Dr. Mazzeo, tengo un conflicto laboral y quisiera una consulta.",
    },
    {
      id: "sucesiones",
      shortTitle: "Sucesiones",
      title: "Sucesiones",
      summary:
        "Inicio y tramitación de sucesiones en CABA y Provincia de Buenos Aires, para ordenar la herencia y disponer de los bienes.",
      situations: [
        "Falleció un familiar y no sabés cómo iniciar la sucesión ni por dónde empezar.",
        "Necesitás vender o transferir un inmueble que todavía figura a nombre del fallecido.",
        "Hay herederos en distintas provincias y querés ordenar el trámite sin viajes innecesarios.",
        "Existen diferencias entre los herederos y preferís acordar antes de llegar a un conflicto judicial.",
      ],
      whatsappPrefill:
        "Hola Dr. Mazzeo, necesito iniciar o continuar una sucesión.",
    },
  ] as PracticeArea[],
  faqs: [
    {
      id: "costo-consulta",
      question: "¿La primera consulta tiene costo?",
      answer:
        "La primera evaluación no tiene costo. Escucho tu caso, reviso la documentación que tengas y te indico si hay un reclamo viable. Si decidís avanzar, te explico los honorarios por escrito antes de firmar cualquier acuerdo.",
    },
    {
      id: "cobertura-geografica",
      question: "¿Atendés en toda CABA y la Provincia de Buenos Aires?",
      answer:
        "Sí. Trabajo en la Ciudad Autónoma de Buenos Aires y en los departamentos judiciales de la Provincia de Buenos Aires. Si tu caso corresponde a otra jurisdicción, te lo aviso en la primera consulta.",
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
        "Lo básico es el acta o denuncia policial, los datos del otro vehículo y su seguro, las fotos del siniestro y la documentación médica de la atención recibida. Si te falta algo, no es un impedimento para consultar: te indico cómo reunir lo que haga falta.",
    },
    {
      id: "honorarios",
      question: "¿Cómo se cobran los honorarios?",
      answer:
        "En los reclamos indemnizatorios trabajo con honorarios de éxito: se calculan sobre el monto que se obtiene y se dejan por escrito antes de iniciar. En las sucesiones pacto un honorario fijo según la complejidad del caso, también por escrito.",
    },
    {
      id: "plazo-sucesion",
      question: "¿Cuánto demora una sucesión?",
      answer:
        "Depende de si es una sucesión simple o si hay bienes, herederos en distintas jurisdicciones o diferencias entre las partes. Una sucesión sin controversias en CABA suele resolverse en algunos meses, mientras que los casos con conflicto llevan más tiempo. En la consulta te doy un plazo estimado para tu situación concreta.",
    },
  ] as FaqItem[],
  sections: {
    // Enables the Coverage section and its Navbar/Footer links when true.
    coverage: false,
  },
} as const;

export function hasConfirmedCredential(value: string): boolean {
  return Boolean(value.trim()) && !/a confirmar/i.test(value);
}

export function buildWhatsAppUrl(message: string): string {
  const digits = siteConfig.brand.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
