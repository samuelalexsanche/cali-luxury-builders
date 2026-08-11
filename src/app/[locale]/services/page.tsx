import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import {
  AnswerBlock,
  SectionHeading,
  ServiceCard,
  Pill,
} from "@/components/blocks";
import { Reveal } from "@/components/motion/reveal";
import { getDictionary } from "@/lib/i18n";
import { services } from "@/lib/services";
import { buildMetadata, breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { href, isLocale, site, type Locale } from "@/lib/site";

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
    route: "services",
    title: dict.services.metaTitle,
    description: dict.services.metaDescription,
  });
}

export default async function ServicesPage({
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
          ...services.map((s) => serviceSchema(locale, s)),
          breadcrumbSchema(locale, [
            { name: dict.nav.home, path: href(locale) },
            { name: dict.nav.services, path: href(locale, "services") },
          ]),
        ]}
      />

      <section className="bg-navy pt-36 pb-16 text-white sm:pt-44 sm:pb-20">
        <div className="container-site">
          <Pill tone="dark">{dict.services.residentialCommercial}</Pill>
          <h1 className="h-display text-gold mt-5">{dict.services.h1}</h1>
          <p className="lede mt-5 max-w-2xl text-white/75">
            {dict.services.lede}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <Reveal>
            <AnswerBlock className="max-w-4xl">
              {dict.services.answer}
            </AnswerBlock>
          </Reveal>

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
          </div>
        </div>
      </section>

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
