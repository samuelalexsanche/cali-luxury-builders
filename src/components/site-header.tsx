"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { getDictionary } from "@/lib/i18n";
import { href, site, LOCALES, type Locale, type RouteKey } from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV: { key: RouteKey; label: keyof ReturnType<typeof getDictionary>["nav"] }[] =
  [
    { key: "services", label: "services" },
    { key: "projects", label: "projects" },
    { key: "about", label: "about" },
    { key: "contact", label: "contact" },
  ];

export function SiteHeader({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const pathname = usePathname() ?? href(locale);
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /**
   * Cambio de idioma conservando la pagina: sustituye solo el primer
   * segmento. El basePath no aparece en `usePathname()` en Next, asi que no
   * hay que quitarlo aqui — y `Link` lo vuelve a anteponer al navegar.
   */
  const swapLocale = (target: Locale) =>
    pathname.replace(/^\/[a-z]{2}(?=\/|$)/, `/${target}`) || href(target);

  const isActive = (key: RouteKey) => {
    const base = href(locale, key);
    return pathname === base || pathname.startsWith(`${base}/`);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-navy/95 shadow-lg backdrop-blur"
          : "bg-navy/80 backdrop-blur-sm",
      )}
    >
      <a
        href="#main"
        className="sr-only-focusable bg-gold text-navy focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        {dict.nav.skipToContent}
      </a>

      <div className="container-site flex h-20 items-center justify-between gap-4">
        <Link
          href={href(locale)}
          className="focus-visible:ring-gold shrink-0 rounded focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          aria-label={site.name}
        >
          <Logo tone="light" />
        </Link>

        <nav
          aria-label={dict.nav.menu}
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV.map((item) => (
            <Link
              key={item.key}
              href={href(locale, item.key)}
              aria-current={isActive(item.key) ? "page" : undefined}
              className={cn(
                "font-display text-sm tracking-wider uppercase transition-colors",
                isActive(item.key)
                  ? "text-gold border-gold border-b-2 pb-0.5"
                  : "text-white/85 hover:text-white",
              )}
            >
              {dict.nav[item.label]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="hidden items-center rounded-full bg-white/10 p-0.5 sm:flex"
            role="group"
            aria-label={dict.nav.language}
          >
            {LOCALES.map((l) => (
              <Link
                key={l}
                href={swapLocale(l)}
                hrefLang={l}
                aria-current={l === locale ? "true" : undefined}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase transition-colors",
                  l === locale
                    ? "bg-gold text-navy"
                    : "text-white/70 hover:text-white",
                )}
              >
                {l}
              </Link>
            ))}
          </div>

          <Button
            asChild
            className="bg-gold text-navy hover:bg-gold-alto h-11 rounded-full px-4 font-semibold sm:px-6"
          >
            <a href={`tel:${site.phoneE164}`}>
              <Phone className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">{site.phone}</span>
              <span className="sm:hidden">{dict.nav.callNow}</span>
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-11 text-white hover:bg-white/10 hover:text-white lg:hidden"
                aria-label={dict.nav.menu}
              >
                <Menu className="size-6" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-navy w-[86vw] sm:max-w-sm">
              <div className="border-b border-white/10 px-4 py-5">
                <SheetTitle className="text-left">
                  <Logo tone="light" />
                </SheetTitle>
                <SheetDescription className="sr-only">
                  {dict.nav.menu}
                </SheetDescription>
              </div>

              <nav
                aria-label={dict.nav.menu}
                className="flex flex-col gap-1 px-4 py-6"
              >
                <Link
                  href={href(locale)}
                  onClick={() => setOpen(false)}
                  className="font-display border-b border-white/10 py-4 text-2xl tracking-wide text-white uppercase"
                >
                  {dict.nav.home}
                </Link>
                {NAV.map((item) => (
                  <Link
                    key={item.key}
                    href={href(locale, item.key)}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.key) ? "page" : undefined}
                    className={cn(
                      "font-display border-b border-white/10 py-4 text-2xl tracking-wide uppercase",
                      isActive(item.key) ? "text-gold" : "text-white",
                    )}
                  >
                    {dict.nav[item.label]}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto px-4 pb-8">
                <p className="eyebrow text-white/50">{dict.nav.language}</p>
                <div className="mt-3 flex gap-2">
                  {LOCALES.map((l) => (
                    <Link
                      key={l}
                      href={swapLocale(l)}
                      hrefLang={l}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "rounded-full px-4 py-2 text-sm font-bold uppercase",
                        l === locale
                          ? "bg-gold text-navy"
                          : "bg-white/10 text-white",
                      )}
                    >
                      {l}
                    </Link>
                  ))}
                </div>
                <p className="mt-6 text-xs text-white/50">
                  {site.license.classificationLabel}
                  <br />
                  {`CSLB #${site.license.number}`}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
