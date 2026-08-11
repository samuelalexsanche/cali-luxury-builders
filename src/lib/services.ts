/**
 * Servicios. Fuente de verdad del sitio.
 *
 * Las cinco categorias son EXACTAMENTE las que publica el cliente hoy en
 * caliluxurybuilders.com/our-services:
 *   New Construction · Remodeling · Repair and Alterations ·
 *   Improvements · Additions/ADUs
 *
 * Lo que agregamos es la descripcion y el detalle de alcance, escrito
 * desde lo que hace una licencia B (General Building Contractor) y desde
 * lo que se ve en sus propias fotos de obra. No inventamos plazos,
 * precios, garantias ni volumen de proyectos: eso lo confirma el cliente.
 */

import type { Locale } from "./site";

export type ServiceSlug =
  | "new-construction"
  | "remodeling"
  | "additions-adus"
  | "repairs-alterations"
  | "improvements";

export type Service = {
  slug: ServiceSlug;
  /** Nombre corto, tal como aparece en la navegacion y en las tarjetas. */
  name: Record<Locale, string>;
  /** Una frase. Es la que se usa en tarjetas y en la meta description. */
  summary: Record<Locale, string>;
  /**
   * Parrafo autocontenido que abre la landing del servicio. Responde la
   * pregunta obvia sin depender del contexto anterior — es lo que extrae
   * un buscador generativo.
   */
  answer: Record<Locale, string>;
  /** Alcance concreto. Nada de adjetivos: verbos y entregables. */
  scope: Record<Locale, string[]>;
  /** Preguntas reales de cliente. Alimentan el FAQPage de la landing. */
  faq: Record<Locale, { q: string; a: string }[]>;
  /** Categoria de proyecto que ilustra este servicio (ver projects.ts). */
  projectTag: string;
};

export const services: Service[] = [
  {
    slug: "new-construction",
    projectTag: "new-construction",
    name: {
      en: "New Construction",
      es: "Obra nueva",
    },
    summary: {
      en: "Ground-up residential and commercial builds, from site prep and foundation through final finishes.",
      es: "Construccion desde cero, residencial y comercial: desde la preparacion del terreno y la cimentacion hasta los acabados finales.",
    },
    answer: {
      en: "Cali Luxury Builders is a licensed California general building contractor (CSLB License #1127045, Class B) that builds residential and commercial projects from the ground up in Riverside County. A ground-up build runs through site preparation, foundation and slab, framing, rough mechanical–electrical–plumbing, exterior envelope, and interior finishes, with the general contractor holding the permit and coordinating every trade.",
      es: "Cali Luxury Builders es un contratista general con licencia de California (licencia CSLB #1127045, clase B) que construye proyectos residenciales y comerciales desde cero en el condado de Riverside. Una obra nueva pasa por preparacion del terreno, cimentacion y losa, estructura, instalaciones ocultas, envolvente exterior y acabados interiores, con el contratista general a cargo del permiso y de coordinar a todos los oficios.",
    },
    scope: {
      en: [
        "Site preparation, grading and utility trenching",
        "Foundations: footings, rebar, forms and slab pours",
        "Wood framing, roof structure and sheathing",
        "Rough electrical, plumbing and mechanical coordination",
        "Exterior envelope: stucco, siding, windows and doors",
        "Interior finishes: drywall, paint, cabinetry and flooring",
        "Permit coordination with the local building department",
      ],
      es: [
        "Preparacion del terreno, nivelacion y zanjas para servicios",
        "Cimentacion: zapatas, armado, cimbra y colado de losa",
        "Estructura de madera, techumbre y forros",
        "Coordinacion de electrico, plomeria y mecanico ocultos",
        "Envolvente exterior: stucco, revestimiento, ventanas y puertas",
        "Acabados interiores: tablaroca, pintura, gabinetes y pisos",
        "Gestion del permiso con el departamento de construccion local",
      ],
    },
    faq: {
      en: [
        {
          q: "Do you handle the building permit?",
          a: "Yes. As the licensed general contractor we pull the permit and coordinate inspections with the local building department. License #1127045.",
        },
        {
          q: "Do you build commercial as well as residential?",
          a: "Yes. A Class B General Building Contractor license covers both. Our completed work includes single-family homes and commercial tenant improvements.",
        },
      ],
      es: [
        {
          q: "¿Ustedes tramitan el permiso de construccion?",
          a: "Si. Como contratista general con licencia sacamos el permiso y coordinamos las inspecciones con el departamento de construccion local. Licencia #1127045.",
        },
        {
          q: "¿Hacen obra comercial ademas de residencial?",
          a: "Si. La licencia clase B de contratista general cubre las dos. Nuestro trabajo terminado incluye casas y remodelaciones de locales comerciales.",
        },
      ],
    },
  },
  {
    slug: "remodeling",
    projectTag: "remodeling",
    name: {
      en: "Remodeling",
      es: "Remodelacion",
    },
    summary: {
      en: "Kitchens, bathrooms, full interiors and commercial spaces rebuilt inside the existing structure.",
      es: "Cocinas, baños, interiores completos y locales comerciales rehechos dentro de la estructura existente.",
    },
    answer: {
      en: "Remodeling rebuilds the inside of a structure that already exists: demolition, new layout, updated electrical and plumbing, and new finishes, without changing the building's footprint. Cali Luxury Builders remodels homes and commercial spaces in Riverside County as a licensed Class B general contractor, handling the trades and the inspections as one contract.",
      es: "Remodelar es rehacer el interior de una estructura que ya existe: demolicion, distribucion nueva, electrico y plomeria actualizados y acabados nuevos, sin cambiar la huella del edificio. Cali Luxury Builders remodela casas y locales comerciales en el condado de Riverside como contratista general con licencia clase B, y maneja los oficios y las inspecciones en un solo contrato.",
    },
    scope: {
      en: [
        "Kitchen remodels: cabinetry, counters and appliance rough-in",
        "Bathroom remodels: tile, fixtures and waterproofing",
        "Full interior gut and rebuild",
        "Commercial tenant improvements and storefront buildouts",
        "Electrical panel upgrades and new circuits",
        "Drywall, texture and paint",
        "Flooring and trim carpentry",
      ],
      es: [
        "Remodelacion de cocina: gabinetes, cubiertas y preparacion de electrodomesticos",
        "Remodelacion de baño: azulejo, muebles e impermeabilizacion",
        "Interior completo: demolicion y reconstruccion",
        "Remodelacion de locales comerciales y adecuacion de fachada",
        "Cambio de panel electrico y circuitos nuevos",
        "Tablaroca, texturizado y pintura",
        "Pisos y carpinteria de acabado",
      ],
    },
    faq: {
      en: [
        {
          q: "Can I stay in the house during the remodel?",
          a: "It depends on the scope. A single bathroom usually lets you stay; a full interior gut with the kitchen and electrical service out typically does not. We tell you which one your project is before work starts.",
        },
        {
          q: "Do you remodel commercial spaces?",
          a: "Yes. Tenant improvements and storefront buildouts are part of our completed work.",
        },
      ],
      es: [
        {
          q: "¿Puedo quedarme en la casa durante la remodelacion?",
          a: "Depende del alcance. Un baño normalmente si; un interior completo con la cocina y el servicio electrico fuera normalmente no. Le decimos cual es su caso antes de empezar.",
        },
        {
          q: "¿Remodelan locales comerciales?",
          a: "Si. La adecuacion de locales y de fachadas comerciales es parte del trabajo que ya tenemos terminado.",
        },
      ],
    },
  },
  {
    slug: "additions-adus",
    projectTag: "adu",
    name: {
      en: "Additions & ADUs",
      es: "Ampliaciones y ADUs",
    },
    summary: {
      en: "Room additions and accessory dwelling units built to California ADU code, permit included.",
      es: "Ampliaciones y unidades habitacionales accesorias (ADU) construidas conforme al codigo de California, con permiso incluido.",
    },
    answer: {
      en: "An ADU (accessory dwelling unit) is a second, self-contained living unit on a lot that already has a home — it needs its own kitchen, bathroom, entrance and utility connections. California state law requires cities to permit ADUs on most single-family lots. Cali Luxury Builders builds attached and detached ADUs and room additions in Riverside County under CSLB License #1127045.",
      es: "Una ADU (unidad habitacional accesoria) es una segunda vivienda independiente en un lote que ya tiene casa: necesita su propia cocina, baño, entrada y conexiones de servicios. La ley estatal de California obliga a las ciudades a permitir ADUs en la mayoria de los lotes unifamiliares. Cali Luxury Builders construye ADUs adosadas e independientes y ampliaciones de cuarto en el condado de Riverside con la licencia CSLB #1127045.",
    },
    scope: {
      en: [
        "Detached ADUs built from the slab up",
        "Attached ADUs and garage conversions",
        "Room additions tied into the existing structure and roofline",
        "Separate kitchen, bathroom and entrance per ADU code",
        "Utility connections: electrical subpanel, water and sewer",
        "Permit coordination and inspection scheduling",
      ],
      es: [
        "ADUs independientes construidas desde la losa",
        "ADUs adosadas y conversion de cochera",
        "Ampliaciones de cuarto integradas a la estructura y al techo existentes",
        "Cocina, baño y entrada propios conforme al codigo de ADU",
        "Conexion de servicios: subpanel electrico, agua y drenaje",
        "Gestion del permiso y calendario de inspecciones",
      ],
    },
    faq: {
      en: [
        {
          q: "What is the difference between an addition and an ADU?",
          a: "An addition expands the existing house and shares its kitchen and entrance. An ADU is a separate legal dwelling with its own kitchen, bathroom and entrance, and it can be rented independently.",
        },
        {
          q: "Can a garage be converted into an ADU?",
          a: "Often yes. A garage conversion is one of the common ADU paths in California because the structure and the slab already exist. Whether your specific garage qualifies depends on your lot and your city.",
        },
      ],
      es: [
        {
          q: "¿Cual es la diferencia entre una ampliacion y una ADU?",
          a: "Una ampliacion agranda la casa existente y comparte su cocina y su entrada. Una ADU es una vivienda legal aparte, con cocina, baño y entrada propios, y se puede rentar por separado.",
        },
        {
          q: "¿Se puede convertir una cochera en ADU?",
          a: "Muchas veces si. La conversion de cochera es uno de los caminos comunes de ADU en California porque la estructura y la losa ya existen. Si su cochera califica depende de su lote y de su ciudad.",
        },
      ],
    },
  },
  {
    slug: "repairs-alterations",
    projectTag: "repairs",
    name: {
      en: "Repair & Alterations",
      es: "Reparacion y modificaciones",
    },
    summary: {
      en: "Structural repairs, water and electrical fixes, and changes to an existing layout.",
      es: "Reparaciones estructurales, arreglos de agua y electricos, y cambios a una distribucion existente.",
    },
    answer: {
      en: "Repair and alteration work fixes or changes part of a building without rebuilding it: replacing damaged framing, correcting a failed water line, upgrading an electrical panel, or moving a wall. Cali Luxury Builders performs licensed repair and alteration work in Riverside County, which matters when the repair touches structure, electrical or plumbing and needs to pass inspection.",
      es: "El trabajo de reparacion y modificacion arregla o cambia una parte del edificio sin reconstruirlo: reponer estructura dañada, corregir una linea de agua que fallo, cambiar un panel electrico o mover un muro. Cali Luxury Builders hace reparaciones y modificaciones con licencia en el condado de Riverside, lo cual importa cuando la reparacion toca estructura, electrico o plomeria y tiene que pasar inspeccion.",
    },
    scope: {
      en: [
        "Structural repairs: framing, beams and load-bearing walls",
        "Water line and hose bib repair and replacement",
        "Electrical panel replacement and circuit repair",
        "Dry rot and water damage rebuild",
        "Removing or relocating interior walls",
        "Stucco and exterior patch repair",
      ],
      es: [
        "Reparacion estructural: estructura, vigas y muros de carga",
        "Reparacion y cambio de lineas de agua y llaves exteriores",
        "Cambio de panel electrico y reparacion de circuitos",
        "Reconstruccion por pudricion y daño de agua",
        "Quitar o reubicar muros interiores",
        "Reparacion de stucco y parches exteriores",
      ],
    },
    faq: {
      en: [
        {
          q: "Does a repair need a permit?",
          a: "It depends on what it touches. Like-for-like cosmetic work usually does not; anything structural, electrical or plumbing usually does. We tell you which category your repair falls in before quoting it.",
        },
        {
          q: "Do you do small jobs?",
          a: "Call and describe the work. Some repairs are worth a dedicated trip and some are better bundled with other work on the property.",
        },
      ],
      es: [
        {
          q: "¿Una reparacion necesita permiso?",
          a: "Depende de lo que toque. Un cambio cosmetico igual por igual normalmente no; algo estructural, electrico o de plomeria normalmente si. Le decimos en cual cae su reparacion antes de cotizarla.",
        },
        {
          q: "¿Hacen trabajos pequeños?",
          a: "Llame y describa el trabajo. Algunas reparaciones justifican una visita dedicada y otras conviene juntarlas con mas trabajo en la propiedad.",
        },
      ],
    },
  },
  {
    slug: "improvements",
    projectTag: "improvements",
    name: {
      en: "Improvements",
      es: "Mejoras",
    },
    summary: {
      en: "Fencing, concrete, hardscape and exterior upgrades that raise what a property is worth.",
      es: "Cercas, concreto, obra exterior y mejoras que suben el valor de la propiedad.",
    },
    answer: {
      en: "Property improvements are the exterior and site work that changes how a property functions and what it appraises for: driveways and concrete flatwork, fencing and gates, grading and drainage, and exterior finishes. Cali Luxury Builders performs improvement work in Riverside County as part of a larger project or on its own.",
      es: "Las mejoras son el trabajo exterior y de sitio que cambia como funciona la propiedad y en cuanto se avalua: entradas y concreto, cercas y portones, nivelacion y drenaje, y acabados exteriores. Cali Luxury Builders hace trabajo de mejoras en el condado de Riverside como parte de un proyecto mayor o por si solo.",
    },
    scope: {
      en: [
        "Concrete flatwork: driveways, patios and walkways",
        "Wood fencing and driveway gates",
        "Grading, drainage and site work",
        "Retaining walls and block work",
        "Exterior stucco and paint",
        "Landscape hardscape",
      ],
      es: [
        "Concreto: entradas, patios y andadores",
        "Cercas de madera y portones de entrada",
        "Nivelacion, drenaje y trabajo de sitio",
        "Muros de contencion y block",
        "Stucco y pintura exterior",
        "Obra dura de jardin",
      ],
    },
    faq: {
      en: [
        {
          q: "Do you do improvements without a larger construction project?",
          a: "Yes. Concrete, fencing and site work are quoted on their own as well as inside a bigger job.",
        },
        {
          q: "Do you handle grading and drainage?",
          a: "Yes. Site prep, grading and drainage are part of our ground-up work and can be contracted separately.",
        },
      ],
      es: [
        {
          q: "¿Hacen mejoras sin un proyecto de construccion mas grande?",
          a: "Si. El concreto, las cercas y el trabajo de sitio se cotizan solos y tambien dentro de un trabajo mayor.",
        },
        {
          q: "¿Hacen nivelacion y drenaje?",
          a: "Si. La preparacion de sitio, la nivelacion y el drenaje son parte de nuestra obra nueva y se pueden contratar aparte.",
        },
      ],
    },
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
