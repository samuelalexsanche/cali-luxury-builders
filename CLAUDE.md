# CLAUDE.md — Cali Luxury Builders

Contexto permanente del proyecto para cualquier agente que trabaje en este
repo. Leelo antes de tocar codigo.

---

## Que es esto

Rediseño completo del sitio de **Cali Luxury Builders Inc**, contratista
general de construccion con licencia en el condado de Riverside, California.

Reemplaza un sitio hecho en un constructor de paginas
(`https://caliluxurybuilders.com`) que tenia **tres paginas y casi nada de
contenido**: nombre, lema "We Build It", telefono, numero de licencia, cinco
categorias de servicio y una galeria con tres imagenes de stock etiquetadas
"Future project".

Cliente final: el dueño de la constructora. Implementa: Mattera Systems.

### El hallazgo que define el proyecto

La biblioteca de medios del sitio anterior tenia **213 fotos propias de
obra** que la galeria publicada no mostraba: cimentaciones armadas, drones
de cimbra, estructura, stucco, ADUs terminadas, locales comerciales
completos, paneles electricos, cuadrilla con ropa de marca. De ahi salieron
las **63 fotos** que hoy son la galeria y las imagenes de todo el sitio.

**Este sitio no usa una sola imagen de stock.** Si vas a agregar una,
detente: la prueba de trabajo es el activo principal de una constructora, y
en cuanto se mezcla stock con obra real deja de creerse todo.

---

## Stack

| Pieza | Eleccion | Por que |
|---|---|---|
| Framework | Next.js 15 App Router, `output: "export"` | HTML estatico, sin servidor, publicable en GitHub Pages |
| Estilos | Tailwind CSS v4 (`@theme inline` en `globals.css`, sin `tailwind.config`) | v4 no usa archivo de config; los tokens viven en CSS |
| Componentes | shadcn/ui (new-york), copiados al repo en `src/components/ui/` | Son nuestros; se editan libremente, no son dependencia |
| Iconos | lucide-react | |
| Animacion | Hooks propios (`src/hooks/`), sin Framer Motion | Solo necesitamos scroll progress; ahorramos ~40 KB |
| i18n | Diccionario TS tipado en `src/lib/i18n.ts` | Dos idiomas, sitio estatico; cero KB de runtime |

**No agregues** framer-motion, GSAP, next-intl, un CMS ni una libreria de
lightbox sin discutirlo: cada uno resuelve un problema que ahora no tenemos.

---

## Marca

Los tres colores y las dos fuentes salen del sitio y del logo del cliente,
no se inventaron:

```
navy  #042334   fondo de marca, texto sobre claro   --navy
gold  #ccac39   acento, titulares sobre navy        --gold
sand  #e1d49f   dorado claro, subtitulos            --sand
```

Fuentes: **Anton** (display, la del "We Build It") y **Jost** (cuerpo).
Ambas self-hosteadas con `next/font`.

Es una marca **oscura**: el navy manda, el dorado es acento. El dorado nunca
va como fondo de bloques largos de texto (contraste) ni como color de
parrafo sobre claro.

El escudo (`/images/brand/logo.png`) es navy con dorado, asi que **sobre
fondo navy va dentro de una pastilla clara** — eso lo resuelve
`Logo tone="light"`. No lo pongas suelto sobre el header.

---

## Estructura

```
src/
├── app/
│   ├── [locale]/              ← ESTE es el root layout (tiene <html>)
│   │   ├── layout.tsx         header, footer, fuentes, JSON-LD global, barra movil
│   │   ├── page.tsx           home
│   │   ├── services/page.tsx
│   │   ├── services/[slug]/page.tsx   ← una landing por servicio (SEO)
│   │   ├── projects/page.tsx  galeria filtrable
│   │   ├── about/page.tsx
│   │   └── contact/page.tsx
│   ├── globals.css            design tokens + utilidades del sitio
│   ├── sitemap.ts             con alternates hreflang
│   ├── robots.ts              permite explicitamente GPTBot, PerplexityBot, ClaudeBot
│   └── not-found.tsx
├── components/
│   ├── ui/                    shadcn (no editar sin motivo)
│   ├── motion/                parallax, reveal
│   ├── blocks.tsx             SectionHeading, AnswerBlock, ServiceCard, Stat, ScopeList, FaqSection, Pill, GoldRule
│   ├── site-header.tsx        client — nav, cambio de idioma, sheet movil
│   ├── site-footer.tsx
│   ├── hero.tsx
│   ├── logo.tsx
│   ├── site-image.tsx         wrapper de next/image que aplica basePath — USALO SIEMPRE
│   ├── project-gallery.tsx    client — filtros + lightbox
│   └── contact-form.tsx       client — hoy es mailto (ver HANDOFF)
├── hooks/
│   ├── use-motion-ok.ts       ¿podemos animar? (reduced-motion + ancho)
│   └── use-scroll-progress.ts progreso 0..1 con rAF + IntersectionObserver
└── lib/
    ├── site.ts                config global, licencia, locales, href(), absoluteUrl()
    ├── services.ts            LOS 5 SERVICIOS — fuente de verdad
    ├── projects.ts            LAS 63 FOTOS y sus categorias
    ├── i18n.ts                diccionarios EN/ES
    ├── seo.ts                 metadata + constructores de JSON-LD
    └── utils.ts               cn, clamp, toE164, withBasePath
```

---

## Reglas del proyecto

### 1. Solo se publica dato verificado
Esta es la regla que manda sobre todas las demas. Del negocio sabemos, y
podemos comprobar: nombre legal, telefono, licencia CSLB #1127045 clase B
activa con fianza de $25,000, ciudad de registro (Perris, condado de
Riverside) y las cinco categorias de servicio.

**No sabemos** —y por lo tanto el sitio NO dice— direccion de calle, correo,
horario, año de fundacion, cuantos proyectos llevan, precios, garantias ni
testimonios. En `site.ts` esos campos estan como `null` a proposito y
`seo.ts` omite el campo del JSON-LD cuando es `null`. Si te encuentras
escribiendo "mas de 10 años de experiencia" o "cientos de clientes
satisfechos", para: nadie lo confirmo.

### 2. Los datos van en `lib/`, nunca en un componente
Telefono, licencia, servicios, fotos y textos viven en `site.ts`,
`services.ts`, `projects.ts` e `i18n.ts`. Si escribes un telefono dentro de
un `.tsx`, para.

### 3. Las imagenes van por `@/components/site-image`, nunca por `next/image`
Con `images.unoptimized` (obligatorio en `output: export`), next/image **no**
antepone el `basePath`. En GitHub Pages, donde el sitio vive en `/<repo>/`,
eso deja todas las imagenes en 404 aunque el CSS y el JS carguen bien.
Importalo como `import { Image } from "@/components/site-image"` y el resto
del codigo no cambia.

### 4. `href()` siempre devuelve ruta absoluta
`href("en", "services", "adu")` → `/en/services/adu`. Nunca construyas
rutas a mano: si devuelves una relativa, los enlaces desde
`/en/services/adu/` apuntan dentro de esa carpeta.

### 5. Mobile first, de verdad
Escribe primero el layout de 320px y despues agrega `sm:` / `lg:`.
Puntos de corte usados: `sm` 640, `md` 768, `lg` 1024. No inventes otros.

### 6. La animacion nunca es requisito para leer
`Reveal` arranca visible y solo se oculta cuando JS confirma que puede
animar. Si JS falla, el contenido sigue ahi.

### 7. Solo animamos `transform` y `opacity`
Nada de animar `top`, `height` o `margin` en scroll. Todo respeta
`prefers-reduced-motion`.

### 8. Los dos idiomas se mantienen sincronizados
El tipo `Dictionary` se deriva del objeto **ingles** (el idioma por defecto
de este sitio). Si agregas una clave en `en` y la olvidas en `es`, el build
falla. Es intencional.

### 9. El `alt` de una foto de obra es contenido, no accesorio
Describe que se ve y en que etapa esta ("Aerial view of formed and rebar-tied
footings"), no adjetivos. En un sitio cuya prueba principal son fotos, el
`alt` es lo unico que indexa un buscador y lo unico que oye un lector de
pantalla.

---

## Comandos

```bash
npm run dev            # desarrollo
npm run build          # next build + postbuild (genera /out listo para Pages)
npm run typecheck      # tsc --noEmit
npm run lint
npm run start          # sirve /out localmente

npm i -D sharp
npm run assets:fetch   # baja y optimiza las fotos segun scripts/assets.manifest.json
```

`npm run build` **debe** correr `scripts/postbuild.mjs`: genera `.nojekyll`
(sin el, GitHub Pages borra `/_next` y el sitio sale sin CSS), el
`index.html` raiz que redirige por idioma y el `404.html`.

Para revisar el export como se vera en Pages, pasa el basePath a mano:

```bash
NEXT_PUBLIC_BASE_PATH=/cali-luxury-builders \
NEXT_PUBLIC_SITE_URL=https://samuelalexsanche.github.io \
npm run build
```

`NEXT_PUBLIC_SITE_URL` es **solo el origen**, sin basePath.

---

## Estado actual

Funcionando y verificado:
- Build limpio: 22 rutas estaticas, 0 errores de tipos, 0 de lint.
- 98 bloques JSON-LD, todos parsean.
- hreflang y canonical correctos en las dos versiones de cada pagina.
- Las 66 imagenes referenciadas existen en el export.
- Un solo `<h1>` por pagina.

Pendiente (detalle y prioridad en `HANDOFF.md`):
- Datos del negocio que solo el cliente puede confirmar.
- Backend del formulario de contacto (hoy abre el cliente de correo).
- Dominio propio.

---

## Tono y contenido

Ingles natural de EE.UU., español neutro sin regionalismos. Frases cortas.

En este rubro lo que convence es un dato comprobable, no un adjetivo:
"licencia clase B #1127045, activa, fianza de $25,000" vale mas que "los
mejores constructores del Inland Empire". Ademas los buscadores generativos
citan datos, no marketing — por eso cada pagina abre con un `AnswerBlock`
autocontenido y lleno de hechos.
