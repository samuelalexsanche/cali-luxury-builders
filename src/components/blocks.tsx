import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Image } from "@/components/site-image";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/** Encabezado de seccion reutilizable. */
export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "start",
  tone = "light",
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "start" | "center";
  /** `dark` = sobre fondo navy. */
  tone?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "eyebrow mb-4",
            tone === "dark" ? "text-gold" : "text-muted-foreground",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <Tag
        className={cn(
          Tag === "h1" ? "h-display" : "h-section",
          tone === "dark" && "text-white",
        )}
      >
        {title}
      </Tag>
      {body ? (
        <p
          className={cn(
            "lede mt-5",
            tone === "dark" ? "text-white/70" : "text-muted-foreground",
          )}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Bloque de respuesta directa (GEO).
 *
 * Un parrafo autocontenido que responde la pregunta principal de la pagina
 * sin depender del contexto anterior. Es lo que un modelo generativo extrae
 * y cita, y lo que Google usa para el featured snippet. Por eso lleva
 * datos duros (numero de licencia, clase, condado) y no adjetivos.
 */
export function AnswerBlock({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border-gold bg-card border-l-4 py-5 pl-5 sm:pl-7",
        className,
      )}
    >
      <p className="text-foreground/90 text-base leading-relaxed sm:text-lg">
        {children}
      </p>
    </div>
  );
}

/** Tarjeta de servicio. Toda la tarjeta es el area clicable. */
export function ServiceCard({
  href: to,
  name,
  summary,
  image,
  imageAlt,
  index,
}: {
  href: string;
  name: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  index?: number;
}) {
  return (
    <Reveal delay={((index ?? 0) % 3) * 90}>
      <Link
        href={to}
        className="group border-border bg-card focus-visible:ring-ring relative flex h-full flex-col overflow-hidden rounded-lg border transition-shadow hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2"
      >
        {image ? (
          <div className="bg-navy relative aspect-16/10 overflow-hidden">
            <Image
              src={image}
              alt={imageAlt ?? ""}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ) : null}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-xl leading-tight sm:text-2xl">{name}</h3>
          <p className="text-muted-foreground mt-3 flex-1 text-sm leading-relaxed">
            {summary}
          </p>
          <span className="text-primary mt-5 inline-flex items-center gap-2 text-sm font-semibold">
            <span
              className="bg-gold h-px w-6 transition-all group-hover:w-10"
              aria-hidden="true"
            />
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

/** Dato duro. Se usa solo con numeros verificables. */
export function Stat({
  value,
  label,
  tone = "light",
}: {
  value: string;
  label: string;
  tone?: "light" | "dark";
}) {
  return (
    <div>
      <p
        className={cn(
          "font-display text-4xl leading-none sm:text-5xl",
          tone === "dark" ? "text-gold" : "text-primary",
        )}
      >
        {value}
      </p>
      <p
        className={cn(
          "mt-2 text-sm",
          tone === "dark" ? "text-white/60" : "text-muted-foreground",
        )}
      >
        {label}
      </p>
    </div>
  );
}

/** Lista de alcance con palomita. */
export function ScopeList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check
            className="text-gold mt-0.5 size-5 shrink-0"
            aria-hidden="true"
          />
          <span className="text-muted-foreground text-sm leading-relaxed">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * FAQ. El acordeon es solo presentacion: las respuestas estan en el DOM
 * desde el primer render para que las lea un crawler sin ejecutar JS.
 */
export function FaqSection({
  title,
  items,
}: {
  title: string;
  items: { q: string; a: string }[];
}) {
  return (
    <div>
      <h2 className="h-section">{title}</h2>
      <Accordion type="single" collapsible className="mt-8">
        {items.map((item, i) => (
          <AccordionItem key={item.q} value={`item-${i}`}>
            <AccordionTrigger className="text-left text-base font-semibold sm:text-lg">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

/** Etiqueta pequeña. */
export function Pill({
  children,
  tone = "light",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase",
        tone === "dark"
          ? "bg-white/10 text-white ring-1 ring-white/20"
          : "bg-secondary text-secondary-foreground",
      )}
    >
      {children}
    </span>
  );
}

/** Regla dorada de marca — el separador que usa el sitio. */
export function GoldRule({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("gold-rule h-1 w-full", className)}
    />
  );
}
