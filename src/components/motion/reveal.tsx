"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type RevealProps = React.ComponentProps<"div"> & {
  /** Retraso en ms — usalo para escalonar tarjetas de una grilla. */
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
};

/**
 * Entrada al hacer scroll. IntersectionObserver + clases CSS, sin libreria.
 *
 * Importante: el estado inicial es visible-por-defecto en el HTML servido
 * (opacity-100) y solo pasamos a "oculto" cuando JS confirma que puede
 * animar. Asi el contenido nunca queda invisible si el JS falla — que es
 * el bug clasico de las animaciones de scroll y un desastre de SEO.
 */
export function Reveal({
  delay = 0,
  direction = "up",
  className,
  children,
  ...props
}: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [armed, setArmed] = React.useState(false);
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    setArmed(true);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const offset =
    direction === "up"
      ? "translateY(28px)"
      : direction === "left"
        ? "translateX(-28px)"
        : direction === "right"
          ? "translateX(28px)"
          : "none";

  return (
    <div
      ref={ref}
      className={cn("motion-safe:transition-all motion-safe:duration-700", className)}
      style={{
        opacity: armed && !shown ? 0 : 1,
        transform: armed && !shown ? offset : "none",
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      {...props}
    >
      {children}
    </div>
  );
}
