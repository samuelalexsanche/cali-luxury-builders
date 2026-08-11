import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck, ExternalLink } from "lucide-react";

import { Hero } from "@/components/hero";
import { Image } from "@/components/site-image";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import {
  AnswerBlock,
  FaqSection,
  GoldRule,
  SectionHeading,
  ServiceCard,
  Stat,
} from "@/components/blocks";
import { getDictionary } from "@/lib/i18n";
import { services } from "@/lib/services";
import { featuredProjects, projects, projectCategories } from "@/lib/projects";
import {
  buildMetadata,
  breadcrumbSchema,
  faqSchema,
  CSLB_VERIFY_URL,
} from "@/lib/seo";
import { href, isLocale, site, type Locale } from "@/lib/site";

/** Imagen de tarjeta por servicio. Todas son obra real de la empresa. */
const SERVICE_IMAGE: Record<string, string> = {
  "new-construction": "/images/hero/jobsite.webp",
  remodeling: "/images/projects/interior-gut-framing.webp",
  "additions-adus": "/images/projects/adu-gray-stucco.webp",
  "repairs-alterations": "/images/services/repairs.webp",
  improvements: "/images/projects/concrete-patio-scored.webp",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l: Locale = isLocale(locale) ? locale : "en";
  const dict = getDictionary(l);
  return buildMetadata({
    locale: l,
    route: "home",
    title: dict.home.metaTitle,
    description: dict.home.metaDescription,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <>
      <JsonLd
        data={[
          faqSchema(dict.home.faq as unknown as { q: string; a: string }[]),
          breadcrumbSchema(locale, [
            { name: dict.nav.home, path: href(locale) },
          ]),
        ]}
      />

      <Hero locale={locale} />

      {/* Respuesta directa + datos verificables. Es el bloque que un
          buscador generativo extrae para responder "¿quien es Cali Luxury
          Builders?" — por eso va arriba y con numeros, no adjetivos. */}
      <section className="section">
        <div className="container-site grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <AnswerBlock>{dict.home.answer}</AnswerBlock>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid grid-cols-3 gap-6">
              <Stat value="B" label={site.license.classificationLabel} />
              <Stat
                value={`#${site.license.number}`}
                label={dict.common.licensePrefix}
              />
              <Stat
                value={`${projects.length}`}
                label={
                  locale === "es" ? "fotos de obra propia" : "photos of our own work"
                }
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Servicios */}
      <section className="bg-secondary section">
        <div className="container-site">
          <SectionHeading
            eyebrow={dict.services.residentialCommercial}
            title={dict.home.servicesTitle}
            body={dict.home.servicesLede}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <ServiceCard
                key={service.slug}
                index={i}
                href={href(locale, "services", service.slug)}
                name={service.name[locale]}
                summary={service.summary[locale]}
                image={SERVICE_IMAGE[service.slug]}
                imageAlt=""
              />
            ))}
            <Reveal delay={180}>
              <Link
                href={href(locale, "services")}
                className="group bg-navy focus-visible:ring-ring flex h-full min-h-45 flex-col justify-between rounded-lg p-6 text-white focus-visible:ring-2 focus-visible:ring-offset-2"
              >
                <h3 className="text-gold text-xl sm:text-2xl">
                  {dict.common.viewAllServices}
                </h3>
                <ArrowRight
                  className="text-gold size-7 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Prueba: fotos reales, una por categoria */}
      <section className="section">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow={dict.nav.projects}
              title={dict.home.proofTitle}
              body={dict.home.proofLede}
            />
            <Button asChild variant="outline" className="rounded-full">
              <Link href={href(locale, "projects")}>
                {dict.common.viewAllProjects}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
            {featuredProjects.map((p, i) => {
              const category = projectCategories.find(
                (c) => c.slug === p.category,
              );
              return (
                <li key={p.slug} className={i === 0 ? "col-span-2 row-span-2" : ""}>
                  <Reveal delay={(i % 4) * 70}>
                    <Link
                      href={`${href(locale, "projects")}#${p.category}`}
                      className="group bg-navy focus-visible:ring-ring relative block h-full w-full overflow-hidden rounded-md focus-visible:ring-2 focus-visible:ring-offset-2"
                    >
                      <div
                        className={
                          i === 0
                            ? "relative aspect-square"
                            : "relative aspect-4/3"
                        }
                      >
                        <Image
                          src={p.src}
                          alt={p.alt[locale]}
                          fill
                          sizes={
                            i === 0
                              ? "(min-width: 1024px) 48vw, 96vw"
                              : "(min-width: 1024px) 24vw, 48vw"
                          }
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="from-navy/90 absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
                      />
                      <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                        <span className="font-display block text-xs tracking-wider text-white uppercase sm:text-sm">
                          {category?.name[locale]}
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Licencia — el argumento de venta real en construccion */}
      <section className="bg-navy relative overflow-hidden text-white">
        <GoldRule />
        <div className="container-site section grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow={dict.common.licensedContractor}
              title={dict.home.licenseTitle}
              body={dict.home.licenseBody}
            />
            <Button
              asChild
              className="bg-gold text-navy hover:bg-gold-alto mt-8 h-12 rounded-full px-7 font-semibold"
            >
              <a
                href={CSLB_VERIFY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {dict.home.licenseCta}
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </Reveal>

          <Reveal delay={120}>
            <dl className="grid gap-px overflow-hidden rounded-lg bg-white/12 sm:grid-cols-2">
              {[
                {
                  t: dict.common.licensePrefix,
                  v: `#${site.license.number}`,
                },
                {
                  t: locale === "es" ? "Clasificacion" : "Classification",
                  v: `Class ${site.license.classification}`,
                },
                {
                  t: locale === "es" ? "Tipo" : "Type",
                  v: site.license.classificationLabel,
                },
                {
                  t: locale === "es" ? "Fianza" : "Contractor bond",
                  v: `$${site.license.bond.toLocaleString("en-US")}`,
                },
              ].map((row) => (
                <div key={row.t} className="bg-navy p-6">
                  <dt className="eyebrow text-white/45">{row.t}</dt>
                  <dd className="font-display text-gold mt-2 text-2xl">
                    {row.v}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 flex items-start gap-2 text-xs text-white/45">
              <ShieldCheck
                className="text-gold mt-0.5 size-4 shrink-0"
                aria-hidden="true"
              />
              {locale === "es"
                ? "Datos del registro publico de la Contractors State License Board de California."
                : "From the public record of the California Contractors State License Board."}
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-site max-w-3xl">
          <FaqSection
            title={dict.common.faqTitle}
            items={dict.home.faq as unknown as { q: string; a: string }[]}
          />
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-secondary section">
        <div className="container-site text-center">
          <SectionHeading
            align="center"
            title={dict.home.ctaTitle}
            body={dict.home.ctaBody}
          />
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-navy hover:bg-navy-2 h-13 rounded-full px-8 text-base text-white"
            >
              <a href={`tel:${site.phoneE164}`}>
                <Phone className="size-5" aria-hidden="true" />
                {site.phone}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-13 rounded-full px-8 text-base"
            >
              <Link href={href(locale, "contact")}>
                {dict.common.getEstimate}
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
