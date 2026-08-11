"use client";

import { useEffect, useState } from "react";

/**
 * Devuelve true solo si podemos animar con seguridad:
 *  - el usuario NO pidio reducir movimiento
 *  - el dispositivo tiene puntero fino o pantalla >= 768px
 *
 * En moviles pequeños desactivamos el parallax pesado a proposito:
 * el scroll con transform en cada frame es la causa #1 de jank en
 * gama media y no aporta nada a la conversion.
 */
export function useMotionOk(minWidth = 768) {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia(`(min-width: ${minWidth}px)`);

    const update = () => setOk(!reduce.matches && wide.matches);
    update();

    reduce.addEventListener("change", update);
    wide.addEventListener("change", update);
    return () => {
      reduce.removeEventListener("change", update);
      wide.removeEventListener("change", update);
    };
  }, [minWidth]);

  return ok;
}

/** Igual que useMotionOk pero sin el corte por ancho — para micro-animaciones. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}
