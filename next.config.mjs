/**
 * Next.js config — export estatico para GitHub Pages.
 *
 * GitHub Pages sirve el sitio desde una subruta cuando es un "project page"
 * (https://usuario.github.io/repo). En ese caso hay que definir basePath.
 * Con dominio propio (CNAME) o "user page", deja NEXT_PUBLIC_BASE_PATH vacio.
 *
 * El workflow de deploy (.github/workflows/deploy.yml) inyecta la variable
 * automaticamente, asi que en local no tienes que tocar nada.
 */

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Genera HTML plano en /out — sin servidor Node, apto para GitHub Pages.
  output: "export",

  // GitHub Pages no tiene el optimizador de imagenes de Next.
  // Optimizamos en build con scripts/fetch-assets.mjs (WebP/AVIF + tamanos).
  images: {
    unoptimized: true,
  },

  // Genera /menu/index.html en vez de /menu.html — necesario para que las
  // rutas limpias funcionen en GitHub Pages sin configuracion de servidor.
  trailingSlash: true,

  basePath,
  assetPrefix: basePath || undefined,

  reactStrictMode: true,

  // Falla el build si hay errores de tipos o lint: preferimos romper el build
  // antes que publicar una regresion.
  typescript: { ignoreBuildErrors: false },
  eslint: { ignoreDuringBuilds: false },
};

export default nextConfig;
