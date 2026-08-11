import type { Metadata } from "next";
import { ExternalLink, MapPin, Phone, ShieldCheck } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { ContactForm } from "@/components/contact-form";
import { AnswerBlock, FaqSection, Pill } from "@/components/blocks";
import { Reveal } from "@/components/motion/reveal";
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
    route: "contact",
    title: dict.contact.metaTitle,
    description: dict.contact.metaDescription,
  });
}

export default async function ContactPage({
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
          faqSchema(dict.contact.faq as unknown as { q: string; a: string }[]),
          breadcrumbSchema(locale, [
            { name: dict.nav.home, path: href(locale) },
            { name: dict.nav.contact, path: href(locale, "contact") },
          ]),
        ]}
      />

      <section className="bg-navy pt-36 pb-16 text-white sm:pt-44 sm:pb-20">
        <div className="container-site">
          <Pill tone="dark">{site.phone}</Pill>
          <h1 className="h-display text-gold mt-5">{dict.contact.h1}</h1>
          <p className="lede mt-5 max-w-2xl text-white/75">
            {dict.contact.lede}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <Reveal>
              <AnswerBlock>{dict.contact.answer}</AnswerBlock>
            </Reveal>

            <Reveal delay={100}>
              <dl className="mt-10 space-y-8">
                <div>
                  <dt className="eyebrow text-muted-foreground">
                    {dict.contact.callTitle}
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={`tel:${site.phoneE164}`}
                      className="font-display text-primary hover:text-navy-2 inline-flex items-center gap-3 text-3xl sm:text-4xl"
                    >
                      <Phone className="size-6 shrink-0" aria-hidden="true" />
                      {site.phone}
                    </a>
                    <p className="text-muted-foreground mt-2 text-sm">
                      {dict.contact.callBody}
                    </p>
                  </dd>
                </div>

                <div>
                  <dt className="eyebrow text-muted-foreground">
                    {dict.contact.areaTitle}
                  </dt>
                  <dd className="text-foreground mt-2 flex items-start gap-3">
                    <MapPin
                      className="text-gold mt-1 size-5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{dict.contact.areaBody}</span>
                  </dd>
                </div>

                <div>
                  <dt className="eyebrow text-muted-foreground">
                    {dict.contact.licenseTitle}
                  </dt>
                  <dd className="text-foreground mt-2 flex items-start gap-3">
                    <ShieldCheck
                      className="text-gold mt-1 size-5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {`${dict.common.licensePrefix} #${site.license.number}`}
                      <br />
                      <span className="text-muted-foreground text-sm">
                        {`Class ${site.license.classification} — ${site.license.classificationLabel}`}
                      </span>
                      <br />
                      <a
                        href={CSLB_VERIFY_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary mt-1 inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4"
                      >
                        {dict.footer.verifyLicense}
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    </span>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <div className="border-border bg-card rounded-lg border p-6 sm:p-8">
              <h2 className="text-2xl">{dict.contact.form.title}</h2>
              <div className="mt-7">
                <ContactForm locale={locale} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary section">
        <div className="container-site max-w-3xl">
          <FaqSection
            title={dict.common.faqTitle}
            items={dict.contact.faq as unknown as { q: string; a: string }[]}
          />
        </div>
      </section>
    </>
  );
}
