import type { Metadata, Viewport } from "next";
import { Anton, Jost } from "next/font/google";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Phone } from "lucide-react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { businessSchema, websiteSchema } from "@/lib/seo";
import { getDictionary } from "@/lib/i18n";
import {
  LOCALES,
  isLocale,
  site,
  absoluteUrl,
  href,
  type Locale,
} from "@/lib/site";

import "../globals.css";

/**
 * Tipografia: son las dos fuentes que ya usa la marca en su sitio actual
 * (Anton para el "We Build It" del hero, Jost para el cuerpo). Se
 * self-hostean en build con next/font, asi que no hay request a Google en
 * runtime ni banner de cookies por fuentes.
 */
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#042334",
  width: "device-width",
  initialScale: 1,
  // Nunca bloqueamos el zoom: es requisito de accesibilidad (WCAG 1.4.4).
  maximumScale: 5,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l: Locale = isLocale(locale) ? locale : "en";
  const dict = getDictionary(l);

  return {
    metadataBase: new URL(absoluteUrl("/")),
    title: {
      default: dict.home.metaTitle,
      template: `%s | ${site.name}`,
    },
    description: dict.home.metaDescription,
    applicationName: site.name,
    referrer: "origin-when-cross-origin",
    formatDetection: { telephone: true, address: true },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <html
      lang={locale === "es" ? "es-US" : "en-US"}
      className={`${anton.variable} ${jost.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-svh flex-col">
        <JsonLd data={[businessSchema(locale), websiteSchema(locale)]} />

        <SiteHeader locale={locale} />

        <main id="main" className="flex-1">
          {children}
        </main>

        <SiteFooter locale={locale} />

        {/* Barra fija en movil. En este rubro la conversion real es una
            llamada: el cliente quiere decirle a alguien que quiere
            construir, no llenar un formulario en el telefono. */}
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] md:hidden">
          <div className="border-border bg-background/92 pointer-events-auto border-t backdrop-blur-xl">
            <div className="container-site grid grid-cols-2 gap-2 py-2.5">
              <Link
                href={href(locale, "contact")}
                className="bg-secondary text-secondary-foreground flex h-11 items-center justify-center rounded-full text-sm font-semibold"
              >
                {dict.common.getEstimate}
              </Link>
              <a
                href={`tel:${site.phoneE164}`}
                className="bg-navy flex h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold text-white"
              >
                <Phone className="size-4" aria-hidden="true" />
                {dict.nav.callNow}
              </a>
            </div>
          </div>
        </div>
        {/* Espaciador para que la barra fija no tape el footer */}
        <div aria-hidden="true" className="h-16 md:hidden" />
      </body>
    </html>
  );
}
