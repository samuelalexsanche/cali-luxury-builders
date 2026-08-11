/**
 * Galeria de proyectos. Fuente de verdad de la seccion /projects.
 *
 * IMPORTANTE: todas estas fotos son obra REAL de Cali Luxury Builders. Se
 * curaron de la biblioteca de medios de su sitio anterior, que tenia 213
 * fotos propias de las cuales la galeria publicada solo mostraba 3
 * imagenes de stock etiquetadas "Future project".
 *
 * Cada archivo se descarga y se convierte con `npm run assets:fetch`; el
 * origen de cada uno esta en `scripts/assets.manifest.json`.
 *
 * Sobre los `alt`: describen lo que se ve y la etapa de obra, no adjetivos.
 * Son texto indexable y lo unico que "ve" un lector de pantalla — y en un
 * sitio cuya prueba principal son fotos, es contenido, no accesorio.
 *
 * Lo que NO hay aqui a proposito: nombre del cliente, direccion, fecha y
 * costo de cada proyecto. Nada de eso esta confirmado. Cuando el cliente
 * los proporcione, se agregan como campos opcionales y las fotos se pueden
 * agrupar por proyecto en vez de por etapa (ver HANDOFF.md).
 */

import type { Locale } from "./site";

export type ProjectCategorySlug =
  | "site-foundation"
  | "framing"
  | "exterior"
  | "interior"
  | "adu"
  | "commercial"
  | "improvements";

export type Project = {
  /** Nombre del archivo sin extension, dentro de /images/projects/. */
  slug: string;
  category: ProjectCategorySlug;
  alt: Record<Locale, string>;
  /** Ruta publica ya resuelta. */
  src: string;
};

export type ProjectCategory = {
  slug: ProjectCategorySlug;
  name: Record<Locale, string>;
  /** Una frase: que se ve en esta categoria. */
  blurb: Record<Locale, string>;
};

/**
 * Las categorias son ETAPAS y TIPOS de obra, no proyectos con nombre.
 * Es lo honesto con lo que sabemos: tenemos fotos sueltas de muchas obras,
 * no expedientes completos de cada una.
 */
export const projectCategories: ProjectCategory[] = [
  {
    slug: "site-foundation",
    name: { en: "Site & Foundation", es: "Sitio y cimentacion" },
    blurb: {
      en: "Grading, layout, footings, rebar and slab pours.",
      es: "Nivelacion, trazo, zapatas, armado y colado de losa.",
    },
  },
  {
    slug: "framing",
    name: { en: "Framing & Structure", es: "Estructura" },
    blurb: {
      en: "Wood framing, roof structure, sheathing and rough-in.",
      es: "Estructura de madera, techumbre, forros e instalaciones ocultas.",
    },
  },
  {
    slug: "exterior",
    name: { en: "Exterior & Roofing", es: "Exterior y techos" },
    blurb: {
      en: "Stucco, lath, weather barrier and shingle roofing.",
      es: "Stucco, malla, barrera de agua y techos de teja asfaltica.",
    },
  },
  {
    slug: "interior",
    name: { en: "Interior Finishes", es: "Acabados interiores" },
    blurb: {
      en: "Kitchens, bathrooms, paint and finished living space.",
      es: "Cocinas, baños, pintura y espacio habitable terminado.",
    },
  },
  {
    slug: "adu",
    name: { en: "ADUs & Additions", es: "ADUs y ampliaciones" },
    blurb: {
      en: "Detached and attached accessory dwelling units, completed.",
      es: "Unidades habitacionales accesorias independientes y adosadas, terminadas.",
    },
  },
  {
    slug: "commercial",
    name: { en: "Commercial", es: "Comercial" },
    blurb: {
      en: "Tenant improvements and storefront buildouts.",
      es: "Adecuacion de locales y remodelacion comercial.",
    },
  },
  {
    slug: "improvements",
    name: { en: "Concrete & Improvements", es: "Concreto y mejoras" },
    blurb: {
      en: "Driveways, patios, walkways, gates and retaining walls.",
      es: "Entradas, patios, andadores, portones y muros de contencion.",
    },
  },
];

const raw = [
  {
    slug: "foundation-forms-aerial",
    category: "site-foundation",
    alt: {
      en: "Aerial view of formed and rebar-tied footings for a new home foundation",
      es: "Vista aerea de zapatas cimbradas y armadas para la cimentacion de una casa nueva",
    },
  },
  {
    slug: "foundation-layout-aerial",
    category: "site-foundation",
    alt: {
      en: "Aerial view of a complete foundation layout formed and ready for inspection",
      es: "Vista aerea de una cimentacion completa cimbrada y lista para inspeccion",
    },
  },
  {
    slug: "foundation-grid-aerial",
    category: "site-foundation",
    alt: {
      en: "Aerial view of foundation forms across a full building pad",
      es: "Vista aerea de la cimbra de cimentacion sobre toda la plataforma del edificio",
    },
  },
  {
    slug: "foundation-walls-aerial",
    category: "site-foundation",
    alt: {
      en: "Aerial view of stem walls and footings before the slab pour",
      es: "Vista aerea de muros de cimentacion y zapatas antes del colado de la losa",
    },
  },
  {
    slug: "slab-rebar-forms",
    category: "site-foundation",
    alt: {
      en: "Rebar grid tied inside slab forms before concrete is placed",
      es: "Malla de varilla armada dentro de la cimbra de losa antes de colar el concreto",
    },
  },
  {
    slug: "rebar-mat-crew",
    category: "site-foundation",
    alt: {
      en: "Crew member walking the rebar mat on a slab before the pour",
      es: "Trabajador sobre la parrilla de varilla de una losa antes del colado",
    },
  },
  {
    slug: "slab-pour-fresh",
    category: "site-foundation",
    alt: {
      en: "Freshly placed concrete slab with perimeter rebar still exposed",
      es: "Losa de concreto recien colada con la varilla perimetral aun expuesta",
    },
  },
  {
    slug: "footing-forms-worker",
    category: "site-foundation",
    alt: {
      en: "Cali Luxury Builders crew member setting footing forms on a residential lot",
      es: "Trabajador de Cali Luxury Builders colocando cimbra de zapatas en un lote residencial",
    },
  },
  {
    slug: "footing-forms-wide",
    category: "site-foundation",
    alt: {
      en: "Formed and braced footings running the length of a new structure",
      es: "Zapatas cimbradas y apuntaladas a lo largo de una estructura nueva",
    },
  },
  {
    slug: "site-survey-transit",
    category: "site-foundation",
    alt: {
      en: "Crew member shooting grades with a survey transit during site layout",
      es: "Trabajador tomando niveles con transito durante el trazo del terreno",
    },
  },
  {
    slug: "site-crew-equipment",
    category: "site-foundation",
    alt: {
      en: "Crew and equipment working a graded building pad",
      es: "Cuadrilla y equipo trabajando una plataforma ya nivelada",
    },
  },
  {
    slug: "framing-house-trusses",
    category: "framing",
    alt: {
      en: "Wood framing and roof trusses standing on a new single-family home",
      es: "Estructura de madera y armaduras de techo levantadas en una casa nueva",
    },
  },
  {
    slug: "framing-two-story",
    category: "framing",
    alt: {
      en: "Two-story wood framing under blue sky on a new build",
      es: "Estructura de madera de dos niveles bajo cielo despejado en una obra nueva",
    },
  },
  {
    slug: "framing-wide-site",
    category: "framing",
    alt: {
      en: "Wide view of wall framing across a residential jobsite",
      es: "Vista amplia del entramado de muros en una obra residencial",
    },
  },
  {
    slug: "roof-sheathing-crew",
    category: "framing",
    alt: {
      en: "Crew installing roof sheathing on a new structure",
      es: "Cuadrilla instalando el forro de la techumbre en una estructura nueva",
    },
  },
  {
    slug: "framing-sheathed-corner",
    category: "framing",
    alt: {
      en: "Sheathed exterior framing with an extended roof overhang",
      es: "Estructura exterior forrada con volado de techo extendido",
    },
  },
  {
    slug: "framing-walls-laid",
    category: "framing",
    alt: {
      en: "Framed walls set in place along a new building footprint",
      es: "Muros armados colocados sobre la huella de un edificio nuevo",
    },
  },
  {
    slug: "framing-openings",
    category: "framing",
    alt: {
      en: "Framed door and window openings on an exterior wall",
      es: "Vanos de puerta y ventana enmarcados en un muro exterior",
    },
  },
  {
    slug: "interior-gut-framing",
    category: "framing",
    alt: {
      en: "Interior stripped to the studs during a full remodel",
      es: "Interior desmontado hasta la estructura durante una remodelacion completa",
    },
  },
  {
    slug: "framing-interior-remodel",
    category: "framing",
    alt: {
      en: "New interior framing dividing rooms during a remodel",
      es: "Estructura interior nueva dividiendo cuartos durante una remodelacion",
    },
  },
  {
    slug: "framing-mep-rough",
    category: "framing",
    alt: {
      en: "Framed interior with plumbing and electrical rough-in in place",
      es: "Interior enmarcado con la plomeria y el electrico ocultos ya instalados",
    },
  },
  {
    slug: "stucco-application-ladder",
    category: "exterior",
    alt: {
      en: "Crew member applying stucco to an exterior wall from a ladder",
      es: "Trabajador aplicando stucco en un muro exterior desde una escalera",
    },
  },
  {
    slug: "stucco-brown-coat",
    category: "exterior",
    alt: {
      en: "Brown coat stucco being floated over lath on an exterior wall",
      es: "Capa de stucco aplicada sobre malla en un muro exterior",
    },
  },
  {
    slug: "roofing-install-crew",
    category: "exterior",
    alt: {
      en: "Crew member installing shingles on a residential roof",
      es: "Trabajador instalando teja asfaltica en un techo residencial",
    },
  },
  {
    slug: "stucco-lath-wrap",
    category: "exterior",
    alt: {
      en: "Weather barrier and stucco lath installed over exterior sheathing",
      es: "Barrera de agua y malla de stucco instaladas sobre el forro exterior",
    },
  },
  {
    slug: "roof-shingles-complete",
    category: "exterior",
    alt: {
      en: "Completed asphalt shingle roof on a residential building",
      es: "Techo de teja asfaltica terminado en un edificio residencial",
    },
  },
  {
    slug: "roof-shingles-detail",
    category: "exterior",
    alt: {
      en: "Close view of finished shingle courses and roof vents",
      es: "Vista cercana de hiladas de teja terminadas y ventilas de techo",
    },
  },
  {
    slug: "stucco-exterior-finished",
    category: "exterior",
    alt: {
      en: "Finished stucco exterior on a completed single-story building",
      es: "Exterior de stucco terminado en un edificio de una planta",
    },
  },
  {
    slug: "stucco-exterior-corner",
    category: "exterior",
    alt: {
      en: "Finished stucco walls and windows on a completed structure",
      es: "Muros de stucco y ventanas terminados en una estructura concluida",
    },
  },
  {
    slug: "kitchen-white-finished",
    category: "interior",
    alt: {
      en: "Finished kitchen with white cabinetry and a new ceiling fan",
      es: "Cocina terminada con gabinetes blancos y ventilador de techo nuevo",
    },
  },
  {
    slug: "kitchen-wood-island",
    category: "interior",
    alt: {
      en: "Finished kitchen with wood cabinetry and a center island",
      es: "Cocina terminada con gabinetes de madera e isla central",
    },
  },
  {
    slug: "interior-vaulted-finished",
    category: "interior",
    alt: {
      en: "Finished interior with a vaulted ceiling and recessed lighting",
      es: "Interior terminado con techo abovedado e iluminacion empotrada",
    },
  },
  {
    slug: "kitchen-white-counter",
    category: "interior",
    alt: {
      en: "Finished kitchen run with white cabinets and countertop",
      es: "Tramo de cocina terminado con gabinetes blancos y cubierta",
    },
  },
  {
    slug: "interior-finish-stage",
    category: "interior",
    alt: {
      en: "Open interior at the finish stage before flooring goes in",
      es: "Interior abierto en etapa de acabados antes de colocar el piso",
    },
  },
  {
    slug: "hallway-finished",
    category: "interior",
    alt: {
      en: "Finished hallway with painted walls and new interior doors",
      es: "Pasillo terminado con muros pintados y puertas interiores nuevas",
    },
  },
  {
    slug: "bathroom-finished-vanity",
    category: "interior",
    alt: {
      en: "Finished bathroom with new vanity, mirror and fixtures",
      es: "Ba\u00f1o terminado con mueble, espejo y muebles sanitarios nuevos",
    },
  },
  {
    slug: "bathroom-finished-tile",
    category: "interior",
    alt: {
      en: "Finished bathroom with tile flooring and a new vanity",
      es: "Ba\u00f1o terminado con piso de azulejo y mueble nuevo",
    },
  },
  {
    slug: "adu-detached-finished",
    category: "adu",
    alt: {
      en: "Completed detached accessory dwelling unit with its own entrance",
      es: "Unidad habitacional accesoria independiente terminada con entrada propia",
    },
  },
  {
    slug: "adu-stucco-walkway",
    category: "adu",
    alt: {
      en: "Finished ADU exterior with stucco walls and a concrete walkway",
      es: "Exterior de ADU terminado con muros de stucco y andador de concreto",
    },
  },
  {
    slug: "adu-gray-stucco",
    category: "adu",
    alt: {
      en: "Completed ADU in gray stucco with new windows and gutters",
      es: "ADU terminada en stucco gris con ventanas y canalones nuevos",
    },
  },
  {
    slug: "adu-brown-stucco",
    category: "adu",
    alt: {
      en: "Completed ADU in brown stucco ready for final walkthrough",
      es: "ADU terminada en stucco cafe lista para el recorrido final",
    },
  },
  {
    slug: "adu-corner-finished",
    category: "adu",
    alt: {
      en: "Finished detached ADU with a private patio door",
      es: "ADU independiente terminada con puerta de patio privada",
    },
  },
  {
    slug: "adu-entry-finished",
    category: "adu",
    alt: {
      en: "Finished ADU entry with new door, windows and exterior lighting",
      es: "Entrada de ADU terminada con puerta, ventanas e iluminacion exterior nuevas",
    },
  },
  {
    slug: "casita-stone-veneer",
    category: "adu",
    alt: {
      en: "Detached casita finished in stone veneer with a tile roof",
      es: "Casita independiente terminada en recubrimiento de piedra con techo de teja",
    },
  },
  {
    slug: "commercial-shop-open",
    category: "commercial",
    alt: {
      en: "Completed commercial buildout with display cases, seating and finished flooring",
      es: "Local comercial terminado con vitrinas, mobiliario y piso acabado",
    },
  },
  {
    slug: "commercial-counter-finished",
    category: "commercial",
    alt: {
      en: "Finished commercial service counter and display refrigeration",
      es: "Barra de servicio y refrigeracion de exhibicion terminadas en un local comercial",
    },
  },
  {
    slug: "commercial-wall-graphics",
    category: "commercial",
    alt: {
      en: "Commercial interior with finished ceiling, lighting and wall graphics",
      es: "Interior comercial con plafon, iluminacion y grafica de muro terminados",
    },
  },
  {
    slug: "commercial-casework",
    category: "commercial",
    alt: {
      en: "Commercial casework and refrigeration set during a tenant improvement",
      es: "Mobiliario y refrigeracion comercial colocados durante la adecuacion de un local",
    },
  },
  {
    slug: "commercial-finish-stage",
    category: "commercial",
    alt: {
      en: "Commercial buildout at the finish stage with equipment being set",
      es: "Adecuacion comercial en etapa de acabados con el equipo colocandose",
    },
  },
  {
    slug: "commercial-ceiling-grid",
    category: "commercial",
    alt: {
      en: "Suspended ceiling grid and lighting installed in a commercial space",
      es: "Plafon suspendido e iluminacion instalados en un espacio comercial",
    },
  },
  {
    slug: "commercial-rough-stage",
    category: "commercial",
    alt: {
      en: "Commercial space during rough-in before finishes are installed",
      es: "Local comercial durante las instalaciones ocultas, antes de los acabados",
    },
  },
  {
    slug: "commercial-interior-progress",
    category: "commercial",
    alt: {
      en: "Commercial tenant improvement in progress with new casework in place",
      es: "Adecuacion de local comercial en proceso con mobiliario nuevo colocado",
    },
  },
  {
    slug: "concrete-patio-scored",
    category: "improvements",
    alt: {
      en: "Finished concrete patio with scored control joints",
      es: "Patio de concreto terminado con juntas de control marcadas",
    },
  },
  {
    slug: "patio-cover-stone",
    category: "improvements",
    alt: {
      en: "Finished patio cover with stone-clad columns over a concrete deck",
      es: "Palapa terminada con columnas recubiertas de piedra sobre losa de concreto",
    },
  },
  {
    slug: "driveway-gate-wood",
    category: "improvements",
    alt: {
      en: "Custom wood driveway gate installed on a concrete apron",
      es: "Porton de madera a la medida instalado sobre un delantal de concreto",
    },
  },
  {
    slug: "concrete-pour-crew",
    category: "improvements",
    alt: {
      en: "Cali Luxury Builders crew member placing concrete for a driveway",
      es: "Trabajador de Cali Luxury Builders colando concreto para una entrada de auto",
    },
  },
  {
    slug: "concrete-walkway-finish",
    category: "improvements",
    alt: {
      en: "Crew member finishing a fresh concrete walkway",
      es: "Trabajador dando acabado a un andador de concreto recien colado",
    },
  },
  {
    slug: "concrete-slab-finish-crew",
    category: "improvements",
    alt: {
      en: "Crew floating and finishing a large concrete slab",
      es: "Cuadrilla aplanando y dando acabado a una losa de concreto grande",
    },
  },
  {
    slug: "outdoor-living-finished",
    category: "improvements",
    alt: {
      en: "Finished outdoor living area with a covered patio and stone column",
      es: "Area exterior terminada con patio techado y columna de piedra",
    },
  },
  {
    slug: "wood-gate-finished",
    category: "improvements",
    alt: {
      en: "Finished wood gate set between block walls",
      es: "Porton de madera terminado colocado entre muros de block",
    },
  },
  {
    slug: "retaining-wall-block",
    category: "improvements",
    alt: {
      en: "Block retaining wall built along a graded slope",
      es: "Muro de contencion de block construido en un talud nivelado",
    },
  },
  {
    slug: "gate-wall-landscape",
    category: "improvements",
    alt: {
      en: "Finished driveway gate, block wall and side-yard landscaping",
      es: "Porton, muro de block y jardineria lateral terminados",
    },
  },
  {
    slug: "driveway-concrete-wide",
    category: "improvements",
    alt: {
      en: "Wide finished concrete driveway at a residential property",
      es: "Entrada de concreto amplia y terminada en una propiedad residencial",
    },
  },
] as const;

export const projects: Project[] = raw.map((p) => ({
  ...p,
  src: `/images/projects/${p.slug}.webp`,
}));

export function projectsByCategory(category: ProjectCategorySlug) {
  return projects.filter((p) => p.category === category);
}

export function categoryName(
  slug: ProjectCategorySlug,
  locale: Locale,
): string {
  return (
    projectCategories.find((c) => c.slug === slug)?.name[locale] ?? slug
  );
}

/** Muestra representativa para la home: una foto fuerte por categoria. */
export const featuredProjects: Project[] = projectCategories
  .map((c) => projects.find((p) => p.category === c.slug))
  .filter((p): p is Project => Boolean(p));
