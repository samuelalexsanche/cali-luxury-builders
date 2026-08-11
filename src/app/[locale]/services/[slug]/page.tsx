import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Phone } from "lucide-react";

import { Image } from "@/components/site-image";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import {
  AnswerBlock,
  FaqSection,
  ScopeList,
  SectionHeading,
  ServiceCard,
} from "@/components/blocks";
import { getDictionary } from "@/lib/i18n";
import { services, getService } from "@/lib/services";
import { projects } from "@/lib/projects";
import {
  buildMetadata,
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
} from "@/lib/seo";
import { href, isLocale, site, LOCALES, type Locale } from "@/lib/site";

const SERVICE_IMAGE: Record<string, string> = {
  "new-construction": "/images/hero/jobsite.webp",
  remodeling: "/images/projects/interior-gut-framing.webp",
  "additions-adus": "/images/projects/adu-gray-stucco.webp",
  "repairs-alterations": "/images/services/repairs.webp",
  improvements: "/images/projects/concrete-patio-scored.webp",
};

/**
 * Categoria de la galeria que ilustra cada servicio. Asi la landing de un
 * servicio muestra fotos REALES de ese tipo de trabajo, no una imagen
 * decorativa cualquiera.
 */
const SERVICE_GALLERY: Record<string, string[]> = {
  "new-construction": ["site-foundation", "framing"],
  remodeling: ["interior", "framing"],
  "additions-adus": ["adu"],
  "repairs-alterations": ["framing", "exterior"],
  improvements: ["improvements"],
};

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    services.map((s) => ({ locale, slug: s.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const l: Locale = isLocale(locale) ? locale : "en";
  const service = getService(slug);
  if (!service) return {};

  return buildMetadata({
    locale: l,
    path: href(l, "services", service.slug),
    title: `${service.name[l]} in Riverside County, CA`,
    description: service.summary[l],
    image: SERVICE_IMAGE[service.slug] ?? "/images/brand/og-default.jpg",
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const dict = getDictionary(locale);
  const others = services.filter((s) => s.slug !== service.slug);
  const galleryCats = SERVICE_GALLERY[service.slug] ?? [];
  const shots = projects
    .filter((p) => galleryCats.includes(p.category))
    .slice(0, 6);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(locale, service),
          faqSchema(service.faq[locale]),
          breadcrumbSchema(locale, [
            { name: dict.nav.home, path: href(locale) },
            { name: dict.nav.services, path: href(locale, "services") },
            {
              name: service.name[locale],
              path: href(locale, "services", service.slug),
            },
          ]),
        ]}
      />

      <section className="bg-navy relative isolate overflow-hidden pt-36 pb-16 text-white sm:pt-44 sm:pb-20">
        <div className="absolute inset-0 -z-10 opacity-25" aria-hidden="true">
          <Image
            src={SERVICE_IMAGE[service.slug] ?? "/images/hero/jobsite.webp"}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="from-navy via-navy/90 to-navy/70 absolute inset-0 -z-10 bg-gradient-to-r"
        />

        <div className="container-site">
          <Link
            href={href(locale, "services")}
            className="text-gold hover:text-gold-alto inline-flex items-center gap-2 text-sm font-semibold"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {dict.common.backToServices}
          </Link>
          <h1 className="h-display text-gold mt-5">{service.name[locale]}</h1>
          <p className="lede mt-5 max-w-2xl text-white/75">
            {service.summary[locale]}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <AnswerBlock>{service.answer[locale]}</AnswerBlock>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="h-section mt-14">{dict.common.scopeTitle}</h2>
              <div className="mt-7">
                <ScopeList items={service.scope[locale]} />
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <aside className="bg-navy sticky top-28 rounded-lg p-7 text-white">
              <h2 className="text-gold text-xl">{dict.home.ctaTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                {dict.home.ctaBody}
              </p>
              <Button
                asChild
                className="bg-gold text-navy hover:bg-gold-alto mt-6 h-12 w-full rounded-full font-semibold"
              >
                <a href={`tel:${site.phoneE164}`}>
                  <Phone className="size-4" aria-hidden="true" />
                  {site.phone}
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="mt-3 h-12 w-full rounded-full border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link href={href(locale, "contact")}>
                  {dict.common.getEstimate}
                </Link>
              </Button>
              <p className="mt-6 border-t border-white/10 pt-5 text-xs text-white/45">
                {`${dict.common.licensePrefix} #${site.license.number} · Class ${site.license.classification}`}
              </p>
            </aside>
          </Reveal>
        </div>
      </section>

      {shots.length ? (
        <section className="bg-secondary section">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow={dict.nav.projects}
                title={dict.projects.h1}
                body={dict.projects.lede}
              />
              <Button asChild variant="outline" className="rounded-full">
                <Link href={href(locale, "projects")}>
                  {dict.common.viewAllProjects}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
              {shots.map((p, i) => (
                <li key={p.slug}>
                  <Reveal delay={(i % 3) * 80}>
                    <div className="bg-navy relative aspect-4/3 overflow-hidden rounded-md">
                      <Image
                        src={p.src}
                        alt={p.alt[locale]}
                        fill
                        sizes="(min-width: 640px) 32vw, 48vw"
                        className="object-cover"
                      />
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="container-site max-w-3xl">
          <FaqSection title={dict.common.faqTitle} items={service.faq[locale]} />
        </div>
      </section>

      <section className="border-border section border-t">
        <div className="container-site">
          <h2 className="h-section">{dict.common.relatedServices}</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s, i) => (
              <ServiceCard
                key={s.slug}
                index={i}
                href={href(locale, "services", s.slug)}
                name={s.name[locale]}
                summary={s.summary[locale]}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
