"use client";

import * as React from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import { Image } from "@/components/site-image";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n";
import {
  projectCategories,
  type Project,
  type ProjectCategorySlug,
} from "@/lib/projects";
import type { Locale } from "@/lib/site";
import { cn } from "@/lib/utils";

type Filter = ProjectCategorySlug | "all";

/**
 * Galeria filtrable con lightbox.
 *
 * Decisiones que importan:
 *  - Filtrar NO desmonta las imagenes, solo las oculta con CSS. Asi las 63
 *    fotos siguen en el HTML estatico y un crawler (o un modelo) las ve
 *    todas, aunque el usuario este viendo una sola categoria.
 *  - El lightbox es un dialog nativo del DOM propio, no una libreria: solo
 *    necesitamos foco atrapado, Escape y flechas.
 *  - `loading="lazy"` en todas menos las primeras: son 63 fotos y el
 *    usuario ve seis.
 */
export function ProjectGallery({
  locale,
  projects,
}: {
  locale: Locale;
  projects: Project[];
}) {
  const dict = getDictionary(locale);
  const [filter, setFilter] = React.useState<Filter>("all");
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  // Las fotos que el usuario esta viendo, en el orden en que las ve: es el
  // orden con el que navegan las flechas del lightbox.
  const visible = React.useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter, projects],
  );

  const close = React.useCallback(() => setOpenIndex(null), []);
  const step = React.useCallback(
    (delta: number) =>
      setOpenIndex((i) =>
        i === null ? null : (i + delta + visible.length) % visible.length,
      ),
    [visible.length],
  );

  React.useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    // Congela el scroll del fondo mientras el lightbox esta abierto.
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openIndex, close, step]);

  const counts = React.useMemo(() => {
    const map = new Map<Filter, number>([["all", projects.length]]);
    for (const c of projectCategories) {
      map.set(c.slug, projects.filter((p) => p.category === c.slug).length);
    }
    return map;
  }, [projects]);

  const current = openIndex === null ? null : visible[openIndex];

  return (
    <div>
      <div
        role="group"
        aria-label={dict.projects.filterLabel}
        className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {(
          [
            { slug: "all" as Filter, label: dict.projects.filterAll },
            ...projectCategories.map((c) => ({
              slug: c.slug as Filter,
              label: c.name[locale],
            })),
          ]
        ).map((chip) => (
          <button
            key={chip.slug}
            type="button"
            onClick={() => setFilter(chip.slug)}
            aria-pressed={filter === chip.slug}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              filter === chip.slug
                ? "bg-navy border-navy text-white"
                : "border-border bg-card text-muted-foreground hover:border-navy/40 hover:text-foreground",
            )}
          >
            {chip.label}
            <span className="ml-2 text-xs opacity-60">
              {counts.get(chip.slug) ?? 0}
            </span>
          </button>
        ))}
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {projects.map((p) => {
          const indexInVisible = visible.indexOf(p);
          const shown = indexInVisible !== -1;
          return (
            <li key={p.slug} className={cn(!shown && "hidden")}>
              <button
                type="button"
                onClick={() => setOpenIndex(indexInVisible)}
                tabIndex={shown ? 0 : -1}
                aria-hidden={!shown}
                className="group focus-visible:ring-ring bg-navy relative block aspect-4/3 w-full overflow-hidden rounded-md focus-visible:ring-2 focus-visible:ring-offset-2"
              >
                <Image
                  src={p.src}
                  alt={p.alt[locale]}
                  fill
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="from-navy/70 absolute inset-0 bg-gradient-to-t via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                />
              </button>
            </li>
          );
        })}
      </ul>

      {visible.length === 0 ? (
        <p className="text-muted-foreground mt-10 text-center">
          {dict.projects.empty}
        </p>
      ) : null}

      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt[locale]}
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/90 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label={dict.projects.lightboxClose}
            className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={dict.projects.lightboxPrev}
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-2 z-10 size-12 rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-white sm:left-6"
          >
            <ChevronLeft className="size-6" aria-hidden="true" />
          </Button>

          <figure
            className="max-h-full w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative mx-auto aspect-4/3 max-h-[76vh] w-full">
              <Image
                src={current.src}
                alt={current.alt[locale]}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mx-auto mt-4 max-w-2xl text-center text-sm text-white/80">
              {current.alt[locale]}
              <span className="mt-1 block text-xs text-white/50">
                {openIndex! + 1} / {visible.length}
              </span>
            </figcaption>
          </figure>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={dict.projects.lightboxNext}
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-2 z-10 size-12 rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-white sm:right-6"
          >
            <ChevronRight className="size-6" aria-hidden="true" />
          </Button>
        </div>
      ) : null}
    </div>
  );
}
