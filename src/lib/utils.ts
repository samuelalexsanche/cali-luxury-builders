import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Limita n al rango [min, max]. */
export function clamp(n: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, n));
}

/**
 * Prefija una ruta interna con el basePath cuando el sitio se sirve desde
 * una subruta de GitHub Pages.
 *
 * next/link si aplica basePath solo; next/image NO lo hace cuando
 * `images.unoptimized` esta activo (el loader por defecto devuelve el src
 * tal cual), por eso las imagenes van via `@/components/site-image`, que
 * llama a este helper. Usalo directamente para cualquier otro recurso
 * estatico: fetch de frames, JSON-LD, og:image.
 */
export function withBasePath(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!path.startsWith("/")) return `${base}/${path}`;
  return `${base}${path}`;
}

/** (951) 356-5769 -> +19513565769 — formato E.164 para tel: y schema.org */
export function toE164(phone: string, country = "1") {
  const digits = phone.replace(/\D/g, "");
  return `+${country}${digits}`;
}
