# Cali Luxury Builders

Sitio web de **Cali Luxury Builders Inc**, contratista general de
construccion con licencia en el condado de Riverside, California
(CSLB #1127045, clase B — General Building Contractor).

Next.js 15 con export estatico, bilingue EN/ES, publicado en GitHub Pages.

**En linea:** https://samuelalexsanche.github.io/cali-luxury-builders/

- Reglas y arquitectura del proyecto → [`CLAUDE.md`](./CLAUDE.md)
- Estado real y pendientes priorizados → [`HANDOFF.md`](./HANDOFF.md)

---

## Comandos

```bash
npm install
npm run dev            # desarrollo en localhost:3000
npm run build          # next build + postbuild → /out listo para Pages
npm run start          # sirve /out
npm run typecheck      # tsc --noEmit
npm run lint
```

### Fotos

Las imagenes no se versionan a mano: se generan desde
[`scripts/assets.manifest.json`](./scripts/assets.manifest.json), que guarda
el origen de cada una.

```bash
npm i -D sharp
npm run assets:fetch
```

Si ya tienes los originales en local:

```bash
ASSETS_CACHE=/ruta/a/originales npm run assets:fetch
```

### Revisar el export como se vera en GitHub Pages

El sitio vive en una subruta (`/cali-luxury-builders/`), asi que en local hay
que pasar el basePath a mano — en CI el workflow lo calcula solo:

```bash
NEXT_PUBLIC_BASE_PATH=/cali-luxury-builders \
NEXT_PUBLIC_SITE_URL=https://samuelalexsanche.github.io \
npm run build
```

`NEXT_PUBLIC_SITE_URL` es **solo el origen**, sin el basePath.

---

## Estructura

```
src/app/[locale]/     paginas (home, services, services/[slug], projects, about, contact)
src/components/       UI; las imagenes van por site-image.tsx
src/lib/              site.ts, services.ts, projects.ts, i18n.ts, seo.ts
public/images/        63 fotos de obra + marca
scripts/              postbuild (Pages) y fetch-assets (fotos)
```

## Deploy

Push a `main` dispara el workflow de GitHub Actions y publica en Pages.
El workflow calcula el `basePath` segun el nombre del repo y respeta las
variables `SITE_URL` y `CUSTOM_DOMAIN` si estan definidas.

## Licencia del contenido

Las fotografias son propiedad de Cali Luxury Builders Inc.
