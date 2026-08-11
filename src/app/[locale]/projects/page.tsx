import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { ProjectGallery } from "@/components/project-gallery";
import { AnswerBlock, Pill } from "@/components/blocks";
import { Reveal } from "@/components/motion/reveal";
import { getDictionary } from "@/lib/i18n";
import { projects, projectCategories } from "@/lib/projects";
import {
  buildMetadata,
  breadcrumbSchema,
  gallerySchema,
} from "@/lib/seo";
import { href, isLocale, type Locale } from "@/lib/site";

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
    route: "projects",
    title: dict.projects.metaTitle,
    description: dict.projects.metaDescription,
    image: "/images/projects/foundation-forms-aerial.webp",
  });
}

export default async function ProjectsPage({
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
          gallerySchema(locale),
          breadcrumbSchema(locale, [
            { name: dict.nav.home, path: href(locale) },
            { name: dict.nav.projects, path: href(locale, "projects") },
          ]),
        ]}
      />

      <section className="bg-navy pt-36 pb-16 text-white sm:pt-44 sm:pb-20">
        <div className="container-site">
          <Pill tone="dark">{dict.common.photoCount(projects.length)}</Pill>
          <h1 className="h-display text-gold mt-5">{dict.projects.h1}</h1>
          <p className="lede mt-5 max-w-2xl text-white/75">
            {dict.projects.lede}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <Reveal>
            <AnswerBlock className="max-w-4xl">
              {dict.projects.answer}
            </AnswerBlock>
          </Reveal>

          {/* Anclas por categoria: la home enlaza a /projects#adu, etc. */}
          <div className="sr-only">
            {projectCategories.map((c) => (
              <h2 key={c.slug} id={c.slug}>
                {c.name[locale]} — {c.blurb[locale]}
              </h2>
            ))}
          </div>

          <div className="mt-12">
            <ProjectGallery locale={locale} projects={projects} />
          </div>
        </div>
      </section>
    </>
  );
}
