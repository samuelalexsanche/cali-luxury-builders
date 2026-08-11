import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";

import { Image } from "@/components/site-image";
import { Button } from "@/components/ui/button";
import { Parallax } from "@/components/motion/parallax";
import { getDictionary } from "@/lib/i18n";
import { href, site, type Locale } from "@/lib/site";

/**
 * Hero del home.
 *
 * La foto es de una obra real de la empresa (casa unifamiliar en
 * estructura), no una imagen de stock. Va a sangre con un velo navy encima
 * porque la foto tiene cielo claro y el titular es dorado: sin el velo, el
 * H1 pierde contraste contra las nubes.
 *
 * Mobile first: en movil es una columna sencilla sobre la foto; el
 * parallax solo entra desde `md`.
 */
export function Hero({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section className="bg-navy relative isolate overflow-hidden">
      <Parallax
        speed={70}
        scaleTo={1.06}
        className="absolute inset-0 -z-20"
        aria-hidden="true"
      >
        <div className="relative h-[115%] w-full">
          <Image
            src="/images/hero/jobsite.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </Parallax>

      {/* Velo de contraste: oscurece la foto lo suficiente para que el
          titular dorado y el texto blanco pasen AA sin apagar la imagen. */}
      <div
        aria-hidden="true"
        className="from-navy via-navy/80 to-navy/40 absolute inset-0 -z-10 bg-gradient-to-r"
      />
      <div
        aria-hidden="true"
        className="from-navy absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t to-transparent"
      />

      <div className="container-site relative pt-36 pb-20 sm:pt-44 sm:pb-24 lg:pt-52 lg:pb-32">
        <div className="max-w-3xl">
          <p className="eyebrow text-gold mb-5">{dict.home.eyebrow}</p>

          <h1 className="h-display text-gold">{dict.home.h1}</h1>

          <p className="lede mt-6 max-w-2xl text-white/80">{dict.home.lede}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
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
              className="h-13 rounded-full border-white/30 bg-transparent px-8 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              <Link href={href(locale, "projects")}>
                {dict.common.viewWork}
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <p className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-white/8 px-4 py-2 text-xs text-white/70 ring-1 ring-white/15">
            <ShieldCheck className="text-gold size-4" aria-hidden="true" />
            {`${dict.common.licensePrefix} #${site.license.number} · Class ${site.license.classification} · ${site.license.classificationLabel}`}
          </p>
        </div>
      </div>
    </section>
  );
}
