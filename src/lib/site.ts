/**
 * Configuracion global del sitio.
 *
 * REGLA DURA: aqui solo entran datos VERIFICADOS del negocio. Lo que no
 * este confirmado por el cliente o por registro publico se queda como
 * `null` y el componente que lo consume simplemente no lo pinta. Ver
 * HANDOFF.md, seccion "Datos pendientes de confirmar".
 */

export const LOCALES = ["en", "es"] as const;
export type Locale = (typeof LOCALES)[number];
/** El sitio actual del cliente esta en ingles; el español es el secundario. */
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * Origen canonico de produccion — SOLO el host, sin basePath.
 * `absoluteUrl()` concatena el basePath por su cuenta; si lo metes aqui
 * tambien, los canonical salen duplicados.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://caliluxurybuilders.com"
).replace(/\/$/, "");

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const site = {
  name: "Cali Luxury Builders",
  /** Razon social segun el registro de la CSLB. */
  legalName: "Cali Luxury Builders Inc",
  tagline: "We Build It",

  /** Telefono publicado en el sitio actual y en la ropa de trabajo. */
  phone: "(951) 992-3322",
  phoneE164: "+19519923322",

  /**
   * Licencia de la Contractors State License Board de California.
   * Clase B = General Building Contractor. Verificable en
   * https://www.cslb.ca.gov/onlineservices/checklicenseII/checklicense.aspx
   */
  license: {
    number: "1127045",
    classification: "B",
    classificationLabel: "General Building Contractor",
    /** Ciudad del registro de la CSLB. No es una direccion de oficina. */
    city: "Perris",
    state: "CA",
    county: "Riverside County",
    bond: 25000,
  },

  /**
   * PENDIENTES DE CONFIRMAR CON EL CLIENTE — no inventar.
   * En cuanto los tengas, rellena aqui y el sitio los publica solo.
   */
  email: null as string | null,
  address: null as {
    street: string;
    city: string;
    state: string;
    zip: string;
  } | null,
  /** { opens: "07:00", closes: "17:00", days: [...] } cuando se confirme. */
  hours: null as { opens: string; closes: string; days: string[] } | null,
  foundedYear: null as number | null,
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
  },

  /**
   * Correo al que llega el formulario mientras no haya backend propio.
   * Cambialo por el del cliente en cuanto lo confirme (ver HANDOFF.md).
   */
  inboxFallback: "matterasystems@gmail.com",
} as const;

/**
 * Rutas del sitio. Las carpetas son en ingles (una sola estructura de
 * archivos) y cada locale trae su propia etiqueta de navegacion.
 */
export const ROUTES = {
  home: "",
  services: "services",
  projects: "projects",
  about: "about",
  contact: "contact",
} as const;

export type RouteKey = keyof typeof ROUTES;

/**
 * Construye una ruta interna con locale.
 *   href("en")                          -> "/en"
 *   href("en", "services")              -> "/en/services"
 *   href("es", "services", "adu")       -> "/es/services/adu"
 *
 * SIEMPRE devuelve ruta absoluta. Si devolviera relativa, un enlace desde
 * /en/services/adu/ apuntaria a /en/services/adu/en/contact.
 */
export function href(
  locale: Locale,
  route: RouteKey | string = "",
  ...rest: string[]
) {
  const key = route as RouteKey;
  const segment = key in ROUTES ? ROUTES[key] : String(route);
  const parts = [locale, segment, ...rest].filter(Boolean);
  return `/${parts.join("/")}`;
}

/**
 * URL absoluta — para canonical, hreflang, JSON-LD, sitemap y Open Graph.
 *
 * El sitio corre con `trailingSlash: true`, asi que la forma canonica de
 * una pagina termina en "/". Los archivos (cualquier ruta con extension,
 * p. ej. la og:image) se dejan tal cual.
 */
export function absoluteUrl(path: string) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const isFile = /\.[a-z0-9]+$/i.test(clean);
  const withSlash = isFile || clean.endsWith("/") ? clean : `${clean}/`;
  return `${SITE_URL}${BASE_PATH}${withSlash}`;
}
