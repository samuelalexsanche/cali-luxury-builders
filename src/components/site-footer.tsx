import Link from "next/link";
import { Phone, ShieldCheck, MapPin } from "lucide-react";

import { Logo } from "@/components/logo";
import { GoldRule } from "@/components/blocks";
import { getDictionary } from "@/lib/i18n";
import { services } from "@/lib/services";
import { CSLB_VERIFY_URL } from "@/lib/seo";
import { href, site, type Locale } from "@/lib/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <GoldRule />
      <div className="container-site py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              {dict.footer.tagline}
            </p>
          </div>

          <nav aria-label={dict.footer.servicesTitle}>
            <h2 className="eyebrow text-gold">{dict.footer.servicesTitle}</h2>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={href(locale, "services", s.slug)}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {s.name[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={dict.footer.companyTitle}>
            <h2 className="eyebrow text-gold">{dict.footer.companyTitle}</h2>
            <ul className="mt-4 space-y-2.5">
              {(["projects", "about", "contact"] as const).map((key) => (
                <li key={key}>
                  <Link
                    href={href(locale, key)}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {dict.nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-gold">{dict.footer.contactTitle}</h2>
            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <a
                  href={`tel:${site.phoneE164}`}
                  className="inline-flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-gold"
                >
                  <Phone className="size-4 shrink-0" aria-hidden="true" />
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/70">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  {site.license.county}
                  <br />
                  California
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-white/70">
                <ShieldCheck
                  className="text-gold mt-0.5 size-4 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {`${dict.common.licensePrefix} #${site.license.number}`}
                  <br />
                  <span className="text-white/50">
                    {`Class ${site.license.classification} — ${site.license.classificationLabel}`}
                  </span>
                  <br />
                  <a
                    href={CSLB_VERIFY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold mt-1 inline-block underline underline-offset-4 hover:text-gold-alto"
                  >
                    {dict.footer.verifyLicense}
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {`© ${year} ${site.legalName}. ${dict.footer.rights}`}
          </p>
          <p>{dict.footer.builtBy}</p>
        </div>
      </div>
    </footer>
  );
}
