import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Phone, ShieldCheck } from "lucide-react";

import { Image } from "@/components/site-image";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import {
  AnswerBlock,
  FaqSection,
  Pill,
  SectionHeading,
} from "@/components/blocks";
import { getDictionary } from "@/lib/i18n";
import {
  buildMetadata,
  breadcrumbSchema,
  faqSchema,
  CSLB_VERIFY_URL,
} from "@/lib/seo";
import { href, isLocale, site, type Locale } from "@/lib/site";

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
    route: "about",
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
    image: "/images/projects/site-crew-equipment.webp",
  });
}

export default async function AboutPage({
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
          faqSchema(dict.about.faq as unknown as { q: string; a: string }[]),
          breadcrumbSchema(locale, [
            { name: dict.nav.home, path: href(locale) },
            { name: dict.nav.about, path: href(locale, "about") },
          ]),
        ]}
      />

      <section className="bg-navy pt-36 pb-16 text-white sm:pt-44 sm:pb-20">
        <div className="container-site">
          <Pill tone="dark">{site.legalName}</Pill>
          <h1 className="h-display text-gold mt-5">{dict.about.h1}</h1>
          <p className="lede mt-5 max-w-2xl text-white/75">{dict.about.lede}</p>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <AnswerBlock>{dict.about.answer}</AnswerBlock>

            <h2 className="h-section mt-14">{dict.about.whatLicenseTitle}</h2>
            <p className="text-muted-foreground mt-5 leading-relaxed">
              {dict.about.whatLicenseBody}
            </p>

            <Button
              asChild
              className="bg-navy hover:bg-navy-2 mt-8 h-12 rounded-full px-7 text-white"
            >
              <a
                href={CSLB_VERIFY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ShieldCheck className="size-4" aria-hidden="true" />
                {dict.footer.verifyLicense}
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </Reveal>

          <Reveal delay={120} direction="right">
            <Parallax speed={40} className="relative">
              <div className="bg-navy relative aspect-4/5 overflow-hidden rounded-lg sm:aspect-square lg:aspect-4/5">
                <Image
                  src="/images/projects/site-crew-equipment.webp"
                  alt={
                    locale === "es"
                      ? "Cuadrilla y equipo de Cali Luxury Builders trabajando una plataforma nivelada"
                      : "Cali Luxury Builders crew and equipment working a graded building pad"
                  }
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Parallax>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary section">
        <div className="container-site">
          <SectionHeading title={dict.about.howWeWorkTitle} />
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {dict.about.howWeWork.map((item, i) => (
              <Reveal key={item.title} delay={i * 90}>
                <div className="border-border bg-card h-full rounded-lg border p-7">
                  <span
                    className="font-display text-gold text-4xl"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-xl">{item.title}</h3>
                  <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site max-w-3xl">
          <FaqSection
            title={dict.common.faqTitle}
            items={dict.about.faq as unknown as { q: string; a: string }[]}
          />
        </div>
      </section>

      <section className="bg-navy section text-white">
        <div className="container-site text-center">
          <SectionHeading
            align="center"
            tone="dark"
            title={dict.home.ctaTitle}
            body={dict.home.ctaBody}
          />
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-gold text-navy hover:bg-gold-alto h-13 rounded-full px-8 text-base font-semibold"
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
              className="h-13 rounded-full border-white/30 bg-transparent px-8 text-base text-white hover:bg-white/10 hover:text-white"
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
