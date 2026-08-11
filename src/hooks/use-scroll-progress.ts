"use client";

import { useEffect, useRef, useState } from "react";

import { clamp } from "@/lib/utils";

type Options = {
  /** Desactiva por completo el listener (p. ej. prefers-reduced-motion). */
  enabled?: boolean;
  /**
   * "cover"  -> 0 cuando el elemento entra por abajo, 1 cuando sale por arriba.
   * "scroll" -> 0 cuando su top toca el top del viewport, 1 cuando su bottom lo toca.
   *             Es el que quieres para secciones altas con sticky dentro.
   */
  mode?: "cover" | "scroll";
};

/**
 * Progreso de scroll (0..1) de un elemento respecto al viewport.
 *
 * Implementacion: un unico listener pasivo + requestAnimationFrame para
 * coalescer lecturas. No usamos IntersectionObserver con thresholds porque
 * necesitamos valor continuo, no escalones. Un IntersectionObserver aparte
 * apaga el rAF cuando la seccion no esta en pantalla — asi no gastamos
 * frames en secciones que no se ven.
 */
export function useScrollProgress<T extends HTMLElement>({
  enabled = true,
  mode = "cover",
}: Options = {}) {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    let frame = 0;
    let visible = false;

    const measure = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      let p: number;
      if (mode === "scroll") {
        // Distancia recorrida desde que el top toca el borde superior
        const total = rect.height - vh;
        p = total > 0 ? clamp(-rect.top / total) : 0;
      } else {
        // El elemento cruza el viewport completo
        const total = rect.height + vh;
        p = clamp((vh - rect.top) / total);
      }

      setProgress(p);
    };

    const onScroll = () => {
      if (!visible || frame) return;
      frame = requestAnimationFrame(measure);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) measure();
      },
      { rootMargin: "10% 0px" },
    );

    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    measure();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled, mode]);

  return { ref, progress };
}
