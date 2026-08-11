/**
 * SEO + GEO.
 *
 * SEO clasico: metadata correcta, canonical, hreflang, Open Graph y datos
 * estructurados validos.
 *
 * GEO (que un LLM pueda citar el sitio):
 *  1. JSON-LD completo — los buscadores generativos leen los datos
 *     estructurados antes que el HTML.
 *  2. Bloques de respuesta directa (`AnswerBlock`): cada pagina abre con un
 *     parrafo autocontenido y citable.
 *  3. FAQPage con preguntas literales de cliente.
 *  4. Hechos verificables ("licencia CSLB #1127045, clase B, activa,
 *     fianza de $25,000") en vez de adjetivos. Un modelo cita el numero de
 *     licencia; no cita "somos los mejores".
 *  5. /llms.txt con el resumen del negocio en texto plano.
 *
 * REGLA: aqui NO se emite ningun campo que no este confirmado. Si
 * `site.address` es null, no sale `address`; si no hay horario, no sale
 * `openingHoursSpecification`. Un dato inventado invalida el bloque entero
 * para Google y es peor que omitirlo.
 */

import type { Metadata } from "next";

import {
  absoluteUrl,
  href,
  site,
  LOCALES,
  type Locale,
  type RouteKey,
} from "./site";
import { services, type Service } from "./services";
import { projectCategories, projects } from "./projects";

const OG_IMAGE = "/images/brand/og-default.jpg";

/** URL publica de verificacion de licencia de la CSLB. */
export const CSLB_VERIFY_URL =
  "https://www.cslb.ca.gov/onlineservices/checklicenseII/checklicense.aspx";

/** Metadata base compartida por todas las paginas. */
export function buildMetadata({
  locale,
  route,
  title,
  description,
  path,
  image = OG_IMAGE,
}: {
  locale: Locale;
  route?: RouteKey | string;
  path?: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const relative = path ?? href(locale, route ?? "");
  const canonical = absoluteUrl(relative);

  // hreflang: una entrada por idioma + x-default apuntando a ingles, que
  // es el idioma principal del publico de esta empresa.
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    const localized = relative.replace(/^\/[a-z]{2}(?=\/|$)/, `/${l}`);
    languages[l] = absoluteUrl(localized);
  }
  languages["x-default"] = languages.en;

  /**
   * Titulo absoluto. Las cadenas de `i18n.ts` ya traen la marca ("Project
   * Gallery | Cali Luxury Builders"), asi que si dejaramos que se aplicara
   * el `template` del layout saldria duplicada. Las que no la traen —el
   * titulo de una landing de servicio— se la agregamos aqui.
   */
  const fullTitle = title.includes(site.name)
    ? title
    : `${title} | ${site.name}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: locale === "es" ? "es_US" : "en_US",
      title: fullTitle,
      description,
      url: canonical,
      images: [{ url: absoluteUrl(image), width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absoluteUrl(image)],
    },
  };
}

/**
 * Direccion. Solo ciudad y estado, que es lo que consta en el registro
 * publico de la CSLB. NO publicamos calle: el registro de un contratista
 * suele ser su domicilio particular y eso lo decide el cliente, no
 * nosotros.
 */
function addressNode() {
  if (site.address) {
    return {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: "US",
    };
  }
  return {
    "@type": "PostalAddress",
    addressLocality: site.license.city,
    addressRegion: site.license.state,
    addressCountry: "US",
  };
}

/**
 * El negocio. `GeneralContractor` es un subtipo valido de LocalBusiness en
 * schema.org y es el que mejor describe una licencia B de California.
 */
export function businessSchema(locale: Locale) {
  const node: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "HomeAndConstructionBusiness"],
    "@id": `${absoluteUrl(href(locale))}#business`,
    name: site.name,
    legalName: site.legalName,
    url: absoluteUrl(href(locale)),
    telephone: site.phoneE164,
    image: absoluteUrl("/images/brand/logo.png"),
    logo: absoluteUrl("/images/brand/logo.png"),
    slogan: site.tagline,
    address: addressNode(),
    areaServed: [
      { "@type": "AdministrativeArea", name: "Riverside County, California" },
      { "@type": "AdministrativeArea", name: "Inland Empire, California" },
    ],
    knowsAbout: services.map((s) => s.name[locale]),
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: `California Contractors State License Board License #${site.license.number} (Class ${site.license.classification} — ${site.license.classificationLabel})`,
      recognizedBy: {
        "@type": "GovernmentOrganization",
        name: "California Contractors State License Board",
        url: "https://www.cslb.ca.gov/",
      },
    },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "CSLB License",
      value: site.license.number,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: locale === "es" ? "Servicios de construccion" : "Construction services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name[locale],
          description: s.summary[locale],
          url: absoluteUrl(href(locale, "services", s.slug)),
        },
      })),
    },
  };

  // Solo si estan confirmados (ver site.ts).
  if (site.email) node.email = site.email;
  if (site.foundedYear) node.foundingDate = String(site.foundedYear);
  if (site.hours) {
    node.openingHoursSpecification = {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.hours.days,
      opens: site.hours.opens,
      closes: site.hours.closes,
    };
  }
  const social = [site.social.facebook, site.social.instagram].filter(Boolean);
  if (social.length) node.sameAs = social;

  return node;
}

export function websiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl(href(locale))}#website`,
    name: site.name,
    url: absoluteUrl(href(locale)),
    inLanguage: locale === "es" ? "es-US" : "en-US",
    publisher: { "@id": `${absoluteUrl(href(locale))}#business` },
  };
}

/** Una landing de servicio. */
export function serviceSchema(locale: Locale, service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name[locale],
    description: service.answer[locale],
    serviceType: service.name.en,
    url: absoluteUrl(href(locale, "services", service.slug)),
    provider: { "@id": `${absoluteUrl(href(locale))}#business` },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Riverside County, California",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.name[locale],
      itemListElement: service.scope[locale].map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item },
      })),
    },
  };
}

/** La galeria de proyectos. */
export function gallerySchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name:
      locale === "es"
        ? "Galeria de proyectos de Cali Luxury Builders"
        : "Cali Luxury Builders project gallery",
    url: absoluteUrl(href(locale, "projects")),
    about: { "@id": `${absoluteUrl(href(locale))}#business` },
    numberOfItems: projects.length,
    associatedMedia: projects.slice(0, 30).map((p) => ({
      "@type": "ImageObject",
      contentUrl: absoluteUrl(p.src),
      caption: p.alt[locale],
      representativeOfPage: false,
    })),
    hasPart: projectCategories.map((c) => ({
      "@type": "ImageGallery",
      name: c.name[locale],
      numberOfItems: projects.filter((p) => p.category === c.slug).length,
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbSchema(
  locale: Locale,
  trail: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: step.name,
      item: absoluteUrl(step.path),
    })),
  };
}
