import NextImage from "next/image";
import type { ComponentProps } from "react";

import { withBasePath } from "@/lib/utils";

/**
 * Imagen del sitio. Usa SIEMPRE este componente en vez de `next/image`.
 *
 * Por que existe: con `images.unoptimized` (obligatorio en `output: export`)
 * el loader por defecto de next/image devuelve el `src` tal cual, sin
 * anteponer el `basePath`. En GitHub Pages, donde el sitio vive en
 * /<repo>/, eso deja TODAS las imagenes en 404 mientras el CSS y el JS —que
 * si respetan basePath— cargan bien, asi que el bug se ve como "el sitio
 * carga pero sin fotos". Aqui lo arreglamos en un solo lugar.
 *
 * Con basePath vacio (dominio propio) `withBasePath` no cambia nada.
 */
export function Image({ src, ...props }: ComponentProps<typeof NextImage>) {
  return (
    <NextImage
      src={typeof src === "string" ? withBasePath(src) : src}
      {...props}
    />
  );
}
