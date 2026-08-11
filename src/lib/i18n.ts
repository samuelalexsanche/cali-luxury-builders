/**
 * Diccionarios EN/ES.
 *
 * El tipo `Dictionary` se deriva del objeto en INGLES (que es el idioma por
 * defecto de este sitio). Si agregas una clave en `en` y olvidas ponerla en
 * `es`, el build falla. Es intencional: no queremos que una version del
 * sitio se quede a medias sin que nadie se entere.
 *
 * Tono: frases cortas, datos concretos, cero adjetivos de venta. En este
 * rubro lo que convence es "licencia B #1127045, activa" — no "los
 * mejores del Inland Empire".
 */

import type { Locale } from "./site";

const en = {
  nav: {
    home: "Home",
    services: "Services",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    callNow: "Call now",
    menu: "Menu",
    closeMenu: "Close menu",
    skipToContent: "Skip to content",
    language: "Language",
  },

  common: {
    licensePrefix: "CSLB License",
    licensedContractor: "Licensed California general contractor",
    getEstimate: "Request an estimate",
    viewWork: "See our work",
    viewAllServices: "All services",
    viewAllProjects: "All projects",
    whatWeDo: "What we do",
    scopeTitle: "What the work includes",
    faqTitle: "Questions we get asked",
    relatedServices: "Other services",
    backToServices: "Back to services",
    backToProjects: "Back to projects",
    photoCount: (n: number) => `${n} photos`,
    projectCount: (n: number) => `${n} projects`,
  },

  home: {
    metaTitle: "Cali Luxury Builders | Licensed General Contractor in Riverside County, CA",
    metaDescription:
      "Licensed California general building contractor (CSLB #1127045). New construction, remodeling, ADUs, repairs and improvements in Riverside County. Call (951) 992-3322.",
    eyebrow: "Riverside County, California",
    h1: "We Build It",
    lede: "Turning your vision into reality. New construction, remodeling and ADUs, built by a licensed California general contractor.",
    answer:
      "Cali Luxury Builders is a licensed California general building contractor based in Riverside County, holding CSLB License #1127045 (Class B, General Building Contractor). We build residential and commercial projects from the ground up and take on remodeling, additions and ADUs, repairs and alterations, and property improvements.",
    servicesTitle: "Residential & commercial",
    servicesLede:
      "Five things we do, under one license and one contract.",
    proofTitle: "Real projects, real photos",
    proofLede:
      "Every photo on this site is from our own jobs — foundations, framing, stucco, finished interiors and commercial buildouts.",
    licenseTitle: "Licensed, bonded and verifiable",
    licenseBody:
      "Anyone can call themselves a builder. In California, only a licensed contractor can legally pull a permit and contract work over $500. Our license is active and you can check it yourself.",
    licenseCta: "Verify on the CSLB site",
    ctaTitle: "Tell us what you want to build",
    ctaBody:
      "Call and describe the project, or send the details and we will come back to you.",
    faq: [
      {
        q: "What areas do you work in?",
        a: "We are based in Riverside County, California and work across the Inland Empire. Call with your address and we will tell you straight whether it is in range.",
      },
      {
        q: "Are you licensed?",
        a: "Yes. CSLB License #1127045, Class B General Building Contractor, active, with a $25,000 contractor bond. You can verify it on the California Contractors State License Board website.",
      },
      {
        q: "Do you work on both homes and commercial buildings?",
        a: "Yes. A Class B license covers both. Our completed work includes single-family homes, ADUs and commercial tenant improvements.",
      },
      {
        q: "How do I get an estimate?",
        a: "Call (951) 992-3322 or send the form on the contact page with what you want built and where the property is.",
      },
    ],
  },

  services: {
    metaTitle: "Construction Services | Cali Luxury Builders",
    metaDescription:
      "New construction, remodeling, additions and ADUs, repairs and alterations, and property improvements in Riverside County, CA. CSLB License #1127045.",
    h1: "Our Services",
    lede: "We bring your vision to life with exceptional construction services.",
    answer:
      "Cali Luxury Builders offers five categories of construction work in Riverside County, California: new construction, remodeling, additions and ADUs, repair and alterations, and property improvements. All of it is contracted under CSLB License #1127045, a Class B General Building Contractor license that covers both residential and commercial projects.",
    residentialCommercial: "Residential & Commercial",
  },

  projects: {
    metaTitle: "Project Gallery | Cali Luxury Builders",
    metaDescription:
      "Photos from real Cali Luxury Builders jobs in Riverside County: foundations, framing, ADUs, remodels, stucco and commercial buildouts.",
    h1: "Our Work",
    lede: "Photos from our own jobsites. No stock images.",
    answer:
      "This gallery shows work completed by Cali Luxury Builders in Riverside County, California, organized by the stage or type of job: site and foundation, framing, exterior and stucco, interior finishes, ADUs and additions, and commercial buildouts.",
    filterAll: "All",
    filterLabel: "Filter by type of work",
    empty: "No photos in this category yet.",
    lightboxClose: "Close",
    lightboxPrev: "Previous photo",
    lightboxNext: "Next photo",
  },

  about: {
    metaTitle: "About | Cali Luxury Builders, Licensed General Contractor",
    metaDescription:
      "Cali Luxury Builders Inc is a licensed Class B general building contractor in Riverside County, California. CSLB License #1127045, active, $25,000 bond.",
    h1: "About Us",
    lede: "A licensed general contractor in Riverside County, California.",
    answer:
      "Cali Luxury Builders Inc is a California general building contractor registered with the Contractors State License Board under license number 1127045. The license is Class B (General Building Contractor), is active, and carries a $25,000 contractor bond. The classification allows the company to contract projects that involve two or more unrelated building trades — which is what a general contractor does on any complete build or remodel.",
    whatLicenseTitle: "What a Class B license means",
    whatLicenseBody:
      "California groups contractors by classification. A Class B General Building Contractor is the classification for whole buildings: it authorizes contracting a project that requires two or more unrelated trades, and it is the license that lets a company act as the general contractor and hold the permit. Specialty licenses (electrical, plumbing, concrete) cover a single trade and cannot take on a complete build.",
    howWeWorkTitle: "How we work",
    howWeWork: [
      {
        title: "One contract",
        body: "You sign with the general contractor. We bring the trades and coordinate them; you are not chasing five separate companies.",
      },
      {
        title: "Permitted work",
        body: "When the work needs a permit, we pull it and schedule the inspections. Unpermitted work is a problem you inherit at resale.",
      },
      {
        title: "Documented on site",
        body: "The photos on this site come from our own jobs. Ask to see the stage of work that matches yours.",
      },
    ],
    faq: [
      {
        q: "Is the license current?",
        a: "Yes. CSLB License #1127045 is active. You can verify the status, the classification and the bond yourself on the CSLB website — that check is free and takes about a minute.",
      },
      {
        q: "Why does the license classification matter?",
        a: "A Class B General Building Contractor can contract a complete build involving multiple trades. A specialty contractor cannot. If someone offers to do your whole remodel on a specialty license, that is worth asking about.",
      },
    ],
  },

  contact: {
    metaTitle: "Contact | Cali Luxury Builders",
    metaDescription:
      "Call (951) 992-3322 or send project details to Cali Luxury Builders, a licensed general contractor in Riverside County, California. CSLB #1127045.",
    h1: "Contact Us",
    lede: "For questions and inquiries.",
    answer:
      "You can reach Cali Luxury Builders by phone at (951) 992-3322, or by sending the project details through the form on this page. The fastest way to get a useful answer is to say what you want built and where the property is.",
    callTitle: "Call",
    callBody: "Fastest way to reach us.",
    licenseTitle: "License",
    areaTitle: "Where we work",
    areaBody: "Riverside County and the surrounding Inland Empire, California.",
    form: {
      title: "Send project details",
      firstName: "First name",
      lastName: "Last name",
      email: "Email address",
      phone: "Phone number",
      projectType: "Type of project",
      projectTypePlaceholder: "Select one",
      city: "Project city",
      message: "Message",
      messagePlaceholder:
        "What do you want built, and where is the property? Include anything you already know: square footage, permits, timeline.",
      required: "Required",
      submit: "Send",
      note: "This form opens your email app with the details filled in. Prefer to talk? Call (951) 992-3322.",
    },
    faq: [
      {
        q: "What is the fastest way to get an estimate?",
        a: "Call (951) 992-3322 and describe the project. Have the property address and, if you have them, any plans or permit numbers.",
      },
      {
        q: "What should I have ready before calling?",
        a: "The address, what you want built, and your rough timeline. If it is a remodel, knowing whether you are moving plumbing or electrical helps a lot.",
      },
    ],
  },

  footer: {
    tagline: "Licensed general building contractor. Riverside County, California.",
    servicesTitle: "Services",
    companyTitle: "Company",
    contactTitle: "Contact",
    verifyLicense: "Verify our license",
    rights: "All rights reserved.",
    builtBy: "Site by Mattera Systems",
  },

  notFound: {
    title: "Page not found",
    body: "That page is not here. Try the services or the project gallery.",
  },
};

/** El español debe tener EXACTAMENTE las mismas claves que el ingles. */
type Dictionary = typeof en;

const es: Dictionary = {
  nav: {
    home: "Inicio",
    services: "Servicios",
    projects: "Proyectos",
    about: "Nosotros",
    contact: "Contacto",
    callNow: "Llamar ahora",
    menu: "Menu",
    closeMenu: "Cerrar menu",
    skipToContent: "Ir al contenido",
    language: "Idioma",
  },

  common: {
    licensePrefix: "Licencia CSLB",
    licensedContractor: "Contratista general con licencia de California",
    getEstimate: "Pedir cotizacion",
    viewWork: "Ver nuestro trabajo",
    viewAllServices: "Todos los servicios",
    viewAllProjects: "Todos los proyectos",
    whatWeDo: "Que hacemos",
    scopeTitle: "Que incluye el trabajo",
    faqTitle: "Preguntas que nos hacen",
    relatedServices: "Otros servicios",
    backToServices: "Volver a servicios",
    backToProjects: "Volver a proyectos",
    photoCount: (n: number) => `${n} fotos`,
    projectCount: (n: number) => `${n} proyectos`,
  },

  home: {
    metaTitle:
      "Cali Luxury Builders | Contratista general con licencia en el condado de Riverside, CA",
    metaDescription:
      "Contratista general de construccion con licencia de California (CSLB #1127045). Obra nueva, remodelacion, ADUs, reparaciones y mejoras en el condado de Riverside. Llame al (951) 992-3322.",
    eyebrow: "Condado de Riverside, California",
    h1: "We Build It",
    lede: "Convertimos su idea en algo real. Obra nueva, remodelacion y ADUs, con un contratista general con licencia de California.",
    answer:
      "Cali Luxury Builders es un contratista general de construccion con licencia de California, con base en el condado de Riverside y licencia CSLB #1127045 (clase B, General Building Contractor). Construimos proyectos residenciales y comerciales desde cero y tomamos trabajos de remodelacion, ampliaciones y ADUs, reparaciones y modificaciones, y mejoras a la propiedad.",
    servicesTitle: "Residencial y comercial",
    servicesLede: "Cinco cosas que hacemos, con una sola licencia y un solo contrato.",
    proofTitle: "Proyectos reales, fotos reales",
    proofLede:
      "Cada foto de este sitio es de nuestras propias obras: cimentaciones, estructura, stucco, interiores terminados y locales comerciales.",
    licenseTitle: "Con licencia, con fianza y verificable",
    licenseBody:
      "Cualquiera puede decir que construye. En California solo un contratista con licencia puede sacar un permiso legalmente y contratar trabajo de mas de $500. Nuestra licencia esta activa y usted mismo puede revisarla.",
    licenseCta: "Verificar en el sitio de la CSLB",
    ctaTitle: "Diganos que quiere construir",
    ctaBody:
      "Llame y describa el proyecto, o mandenos los detalles y le respondemos.",
    faq: [
      {
        q: "¿En que zonas trabajan?",
        a: "Estamos en el condado de Riverside, California, y trabajamos en el Inland Empire. Llame con su direccion y le decimos derecho si queda dentro del rango.",
      },
      {
        q: "¿Tienen licencia?",
        a: "Si. Licencia CSLB #1127045, clase B General Building Contractor, activa, con fianza de contratista de $25,000. Puede verificarla en el sitio de la Contractors State License Board de California.",
      },
      {
        q: "¿Trabajan tanto en casas como en edificios comerciales?",
        a: "Si. La licencia clase B cubre las dos. Nuestro trabajo terminado incluye casas, ADUs y remodelacion de locales comerciales.",
      },
      {
        q: "¿Como pido una cotizacion?",
        a: "Llame al (951) 992-3322 o mande el formulario de la pagina de contacto con lo que quiere construir y donde esta la propiedad.",
      },
    ],
  },

  services: {
    metaTitle: "Servicios de construccion | Cali Luxury Builders",
    metaDescription:
      "Obra nueva, remodelacion, ampliaciones y ADUs, reparaciones y modificaciones, y mejoras a la propiedad en el condado de Riverside, CA. Licencia CSLB #1127045.",
    h1: "Nuestros servicios",
    lede: "Convertimos su idea en algo real con servicios de construccion de verdad.",
    answer:
      "Cali Luxury Builders ofrece cinco categorias de trabajo de construccion en el condado de Riverside, California: obra nueva, remodelacion, ampliaciones y ADUs, reparacion y modificaciones, y mejoras a la propiedad. Todo se contrata con la licencia CSLB #1127045, una licencia clase B de contratista general que cubre proyectos residenciales y comerciales.",
    residentialCommercial: "Residencial y comercial",
  },

  projects: {
    metaTitle: "Galeria de proyectos | Cali Luxury Builders",
    metaDescription:
      "Fotos de obras reales de Cali Luxury Builders en el condado de Riverside: cimentaciones, estructura, ADUs, remodelaciones, stucco y locales comerciales.",
    h1: "Nuestro trabajo",
    lede: "Fotos de nuestras propias obras. Nada de imagenes de stock.",
    answer:
      "Esta galeria muestra trabajo terminado por Cali Luxury Builders en el condado de Riverside, California, organizado por etapa o tipo de obra: sitio y cimentacion, estructura, exterior y stucco, acabados interiores, ADUs y ampliaciones, y locales comerciales.",
    filterAll: "Todo",
    filterLabel: "Filtrar por tipo de trabajo",
    empty: "Todavia no hay fotos en esta categoria.",
    lightboxClose: "Cerrar",
    lightboxPrev: "Foto anterior",
    lightboxNext: "Foto siguiente",
  },

  about: {
    metaTitle: "Nosotros | Cali Luxury Builders, contratista general con licencia",
    metaDescription:
      "Cali Luxury Builders Inc es un contratista general de construccion clase B con licencia en el condado de Riverside, California. Licencia CSLB #1127045, activa, fianza de $25,000.",
    h1: "Nosotros",
    lede: "Un contratista general con licencia en el condado de Riverside, California.",
    answer:
      "Cali Luxury Builders Inc es un contratista general de construccion de California registrado ante la Contractors State License Board con el numero de licencia 1127045. La licencia es clase B (General Building Contractor), esta activa y tiene una fianza de contratista de $25,000. Esa clasificacion permite a la empresa contratar proyectos que involucran dos o mas oficios distintos, que es justo lo que hace un contratista general en cualquier obra o remodelacion completa.",
    whatLicenseTitle: "Que significa una licencia clase B",
    whatLicenseBody:
      "California agrupa a los contratistas por clasificacion. La clase B, General Building Contractor, es la de edificios completos: autoriza contratar un proyecto que requiere dos o mas oficios distintos, y es la licencia que permite actuar como contratista general y ser titular del permiso. Las licencias de especialidad (electrico, plomeria, concreto) cubren un solo oficio y no pueden tomar una obra completa.",
    howWeWorkTitle: "Como trabajamos",
    howWeWork: [
      {
        title: "Un solo contrato",
        body: "Usted firma con el contratista general. Nosotros traemos a los oficios y los coordinamos; usted no anda persiguiendo a cinco empresas distintas.",
      },
      {
        title: "Trabajo con permiso",
        body: "Cuando el trabajo necesita permiso, lo sacamos y agendamos las inspecciones. El trabajo sin permiso es un problema que le queda a usted al momento de vender.",
      },
      {
        title: "Documentado en obra",
        body: "Las fotos de este sitio son de nuestras propias obras. Pida ver la etapa de trabajo que se parece a la suya.",
      },
    ],
    faq: [
      {
        q: "¿La licencia esta vigente?",
        a: "Si. La licencia CSLB #1127045 esta activa. Usted puede verificar el estado, la clasificacion y la fianza en el sitio de la CSLB — esa consulta es gratis y toma como un minuto.",
      },
      {
        q: "¿Por que importa la clasificacion de la licencia?",
        a: "Un contratista general clase B puede contratar una obra completa con varios oficios. Un contratista de especialidad no. Si alguien le ofrece hacerle toda la remodelacion con una licencia de especialidad, vale la pena preguntar.",
      },
    ],
  },

  contact: {
    metaTitle: "Contacto | Cali Luxury Builders",
    metaDescription:
      "Llame al (951) 992-3322 o mande los detalles de su proyecto a Cali Luxury Builders, contratista general con licencia en el condado de Riverside, California. CSLB #1127045.",
    h1: "Contacto",
    lede: "Para preguntas y cotizaciones.",
    answer:
      "Puede contactar a Cali Luxury Builders por telefono al (951) 992-3322, o mandando los detalles del proyecto por el formulario de esta pagina. La forma mas rapida de obtener una respuesta util es decir que quiere construir y donde esta la propiedad.",
    callTitle: "Llamar",
    callBody: "La forma mas rapida de localizarnos.",
    licenseTitle: "Licencia",
    areaTitle: "Donde trabajamos",
    areaBody: "Condado de Riverside y el Inland Empire, California.",
    form: {
      title: "Mande los detalles del proyecto",
      firstName: "Nombre",
      lastName: "Apellido",
      email: "Correo electronico",
      phone: "Telefono",
      projectType: "Tipo de proyecto",
      projectTypePlaceholder: "Seleccione uno",
      city: "Ciudad del proyecto",
      message: "Mensaje",
      messagePlaceholder:
        "¿Que quiere construir y donde esta la propiedad? Incluya lo que ya sepa: metros, permisos, tiempos.",
      required: "Obligatorio",
      submit: "Enviar",
      note: "Este formulario abre su aplicacion de correo con los datos ya escritos. ¿Prefiere hablar? Llame al (951) 992-3322.",
    },
    faq: [
      {
        q: "¿Cual es la forma mas rapida de conseguir una cotizacion?",
        a: "Llame al (951) 992-3322 y describa el proyecto. Tenga a la mano la direccion de la propiedad y, si los tiene, los planos o el numero de permiso.",
      },
      {
        q: "¿Que debo tener listo antes de llamar?",
        a: "La direccion, que quiere construir y en cuanto tiempo aproximado. Si es remodelacion, saber si va a mover plomeria o electrico ayuda mucho.",
      },
    ],
  },

  footer: {
    tagline: "Contratista general de construccion con licencia. Condado de Riverside, California.",
    servicesTitle: "Servicios",
    companyTitle: "Empresa",
    contactTitle: "Contacto",
    verifyLicense: "Verificar nuestra licencia",
    rights: "Todos los derechos reservados.",
    builtBy: "Sitio por Mattera Systems",
  },

  notFound: {
    title: "Pagina no encontrada",
    body: "Esa pagina no esta aqui. Pruebe con los servicios o con la galeria de proyectos.",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, es };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
