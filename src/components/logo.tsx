import { Image } from "@/components/site-image";

import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/**
 * Logotipo. Usa el escudo oficial de la marca
 * (`/images/brand/logo.png`, recortado con transparencia).
 *
 * `variant="mark"` deja solo el escudo — para la barra movil, donde el
 * lockup completo no cabe sin encogerse hasta volverse ilegible.
 */
export function Logo({
  className,
  variant = "full",
  tone = "dark",
}: {
  className?: string;
  variant?: "full" | "mark";
  /** `light` = sobre fondo navy. */
  tone?: "dark" | "light";
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      {/*
        El escudo de la marca es navy con dorado. Sobre el header navy se
        pierde, asi que sobre fondo oscuro va dentro de una pastilla clara.
        Sobre fondo claro no hace falta.
      */}
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center",
          tone === "light" && "rounded-full bg-white/95 p-1.5 shadow-sm",
        )}
      >
        <Image
          src="/images/brand/logo.png"
          alt=""
          width={160}
          height={106}
          className="h-7 w-auto object-contain sm:h-9"
          priority
        />
      </span>
      {variant === "full" ? (
        <span className="font-display leading-[1.05]">
          <span
            className={cn(
              "block text-[0.95rem] tracking-wide uppercase sm:text-[1.1rem]",
              tone === "light" ? "text-white" : "text-primary",
            )}
          >
            {site.name}
          </span>
          <span
            className={cn(
              "block text-[0.55rem] tracking-[0.2em] uppercase sm:text-[0.62rem]",
              tone === "light" ? "text-gold" : "text-muted-foreground",
            )}
          >
            General Contracting
          </span>
        </span>
      ) : null}
    </span>
  );
}
