# HANDOFF — Cali Luxury Builders

Estado real del proyecto y pendientes en orden de prioridad.

Lee tambien `CLAUDE.md` (reglas y arquitectura) y `README.md` (comandos).

---

## 0. Contexto en 60 segundos

Rediseño del sitio de **Cali Luxury Builders Inc**, contratista general de
construccion (licencia CSLB #1127045, clase B) en el condado de Riverside,
California.

El sitio anterior (`https://caliluxurybuilders.com`, sigue en linea) tenia
tres paginas: un hero con foto de stock, una lista de cinco servicios sin
descripcion y una galeria con tres imagenes de stock etiquetadas "Future
project". Ninguna direccion, correo, horario ni prueba de trabajo.

**Lo que cambio el proyecto:** su biblioteca de medios tenia 213 fotos
propias de obra que el sitio no mostraba. De ahi salieron las 63 fotos que
hoy son la galeria y todas las imagenes del sitio.

Stack: Next.js 15 App Router con `output: "export"`, Tailwind v4, shadcn/ui,
i18n EN/ES por rutas. Destino: GitHub Pages.

**Estado verificado:** build limpio (22 rutas), 0 errores de tipos, 0 de
lint, 98 bloques JSON-LD validos, hreflang correcto, ninguna imagen rota.

---

## 1. Publicar — YA HECHO

El sitio esta publicado en
**https://samuelalexsanche.github.io/cali-luxury-builders/**
(repo `samuelalexsanche/cali-luxury-builders`, Pages con GitHub Actions).

Todavia **no hay dominio propio apuntado a este sitio**. El dominio
`caliluxurybuilders.com` sigue sirviendo el sitio viejo. Por eso la URL
canonica, el sitemap, el hreflang y la og:image apuntan a github.io.

Para trabajar en local:

```bash
npm install
npm run build
npm run start      # sirve /out
```

Para revisar el export como se vera en Pages:

```bash
NEXT_PUBLIC_BASE_PATH=/cali-luxury-builders \
NEXT_PUBLIC_SITE_URL=https://samuelalexsanche.github.io \
npm run build
```

`NEXT_PUBLIC_SITE_URL` es **solo el origen**, sin el basePath:
`absoluteUrl()` concatena el basePath por su cuenta y si lo incluyes sale
duplicado.

### Cuando se apunte el dominio
1. En el repo, define la variable `CUSTOM_DOMAIN` (Settings → Secrets and
   variables → Actions → Variables) con `caliluxurybuilders.com`.
2. Define tambien `SITE_URL` con `https://caliluxurybuilders.com`.
3. En el DNS, apunta el dominio a GitHub Pages (A records al apex o CNAME de
   `www` a `samuelalexsanche.github.io`).
4. En Settings → Pages, escribe el dominio y activa "Enforce HTTPS".
5. Con dominio propio, `basePath` queda vacio automaticamente.

### Si el sitio sale sin estilos
Es Jekyll comiendose `/_next`. Confirma que `out/.nojekyll` existe despues
del build. Si falta, `scripts/postbuild.mjs` no corrio.

---

## 2. Pendientes por prioridad

### P0 — Datos que solo el cliente puede confirmar

Esto es lo unico que separa al sitio de estar completo. **Nada de esto se
puede inventar**: son datos de un contratista con licencia y publicar algo
incorrecto es un problema real, no un detalle de copy.

En `src/lib/site.ts` estan como `null` y el sitio simplemente no los pinta.
En cuanto los tengas, los rellenas ahi y aparecen solos en la pagina y en el
JSON-LD.

**a) Correo de contacto.**
Hoy el formulario abre un `mailto:` a `matterasystems@gmail.com`
(`site.inboxFallback`). Pon el correo real del cliente en `site.email`.

**b) Direccion.**
El sitio hoy solo dice "Riverside County, California" y en el JSON-LD emite
ciudad y estado del registro publico de la CSLB (Perris, CA), sin calle.
Deliberadamente: el domicilio de registro de un contratista suele ser su
casa, y publicarlo es decision del cliente, no nuestra. Si tiene oficina o
patio con direccion publica, rellena `site.address` y el `LocalBusiness`
pasa a tener `PostalAddress` completo — que es lo que Google necesita para
el paquete de mapas local.

**c) Horario.**
`site.hours` en `null`. Con horario confirmado sale
`openingHoursSpecification` en el JSON-LD.

**d) Año de fundacion y volumen de trabajo.**
`site.foundedYear` en `null`. La licencia se emitio en 2024, pero eso NO
significa que la empresa o su gente empezaran en 2024 — mucha cuadrilla
trabaja años antes de sacar licencia propia. Preguntale al cliente en vez
de deducirlo.

**e) Redes sociales.**
`site.social` en `null`. No encontre perfiles enlazados desde su sitio.

**f) Areas de servicio especificas.**
Hoy decimos "Riverside County y el Inland Empire". Si el cliente confirma
las ciudades donde de verdad trabaja (Perris, Menifee, Moreno Valley,
Hemet, Lake Elsinore, Temecula...), vale mucho: una landing por ciudad es
la palanca #1 de SEO local para una constructora, igual que las landings de
servicio que ya existen.

### P1 — Primera semana

**g) Formulario de contacto con backend.**
Hoy `src/components/contact-form.tsx` abre el cliente de correo del usuario
(`mailto:`). Funciona sin dependencias, pero pierde envios. Para recibirlos
en bandeja, cambia a Formspree o Web3Forms (plan gratis, funcionan en
sitios estaticos):

```tsx
// Reemplaza handleSubmit por un POST y quita el mailto
<form action="https://formspree.io/f/XXXXXXX" method="POST" className="grid gap-5">
```

Manten los `name` de los inputs como estan (`firstName`, `lastName`,
`email`, `phone`, `projectType`, `city`, `message`) para que el correo
llegue legible.

**h) Google Business Profile.**
Es lo mas rentable que puede hacer esta empresa y no cuesta nada. Si ya
tiene ficha, enlazala a `/en/services/<slug>/` segun corresponda, no al
home. Si no la tiene, crearla es prioridad sobre cualquier cosa de este
repo.

**i) Google Search Console + Bing.**
Verifica el dominio, sube `sitemap.xml` y pide indexacion de las 10 landings
de servicio. Son las que traen trafico.

**j) Analitica.**
No hay ninguna. Plausible o Umami son mejores que GA4 aqui: mas ligeros y
sin banner de cookies en la mayoria de jurisdicciones. Se agregan en
`src/app/[locale]/layout.tsx` con `next/script` y
`strategy="afterInteractive"`.

### P2 — Cuando haya contenido del cliente

**k) Proyectos con nombre, no solo etapas.**
Hoy la galeria agrupa las 63 fotos por **etapa y tipo de obra** (sitio y
cimentacion, estructura, exterior, interiores, ADUs, comercial, mejoras).
Es lo honesto con lo que tenemos: fotos sueltas de muchas obras, sin saber
cual pertenece a cual.

Si el cliente puede decir "estas 12 fotos son la ADU de Menifee, terminada
en marzo de 2025, 800 pies cuadrados", la galeria pasa a ser un portafolio
de proyectos con caso de estudio — que convierte muchisimo mas. La forma:
agregar un tipo `Project` con `title`, `city`, `year`, `sqft` y `photos[]`
en `projects.ts`, y una ruta `/projects/[slug]`.

**l) Testimonios y reseñas.**
No hay ninguno publicado y no se inventan. Cuando existan reseñas de Google,
se pueden mostrar y emitir `AggregateRating` en el JSON-LD — pero **solo**
con reseñas reales y verificables; inventarlas invalida el bloque entero y
es motivo de penalizacion.

**m) Las otras 150 fotos.**
La biblioteca completa (213) esta mapeada en el proceso de curacion. Si el
cliente quiere mas galeria, hay material; se curaron 63 por peso de pagina y
porque muchas se repiten o estan borrosas.

**n) Video.**
Una constructora con dron ya grabando (hay tomas aereas de cimentacion en la
galeria) tiene material obvio para un hero en video. No lo metas sin
presupuesto de peso: el hero actual pesa 219 KB.

---

## 3. Decisiones tomadas (y por que)

| Decision | Razon |
|---|---|
| Ninguna imagen de stock, ni una | La prueba de trabajo es el activo de una constructora. El sitio anterior tenia stock con la palabra "Future project" encima y eso destruye la credibilidad de todo lo demas |
| Galeria por etapa de obra, no por proyecto | No sabemos que foto pertenece a que obra. Agrupar por etapa es verdad; inventar proyectos no |
| `site.address`, `hours`, `email`, `foundedYear` en `null` | Dato inventado en un JSON-LD de contratista con licencia es peor que dato ausente |
| Sin precios ni plazos | Varian por proyecto; publicarlos mal genera conflictos en obra |
| Sin testimonios | No hay ninguno confirmado |
| La licencia como argumento central del sitio | En California es el diferenciador real y verificable frente a quien trabaja sin licencia. Es tambien el dato que un LLM puede citar |
| Bilingue EN/ES con ingles por defecto | El sitio actual esta en ingles; el Inland Empire tiene mucho cliente que busca en español |
| Landing por servicio | Mismo patron que una landing por sucursal: es donde entra el trafico de busqueda local |
| `[locale]/layout.tsx` es el root layout | Permite `<html lang>` correcto por idioma. Patron oficial de i18n de Next |
| `index.html` y `404.html` los genera un postbuild | Con `output: export` no hay middleware para redirigir la raiz |
| `trailingSlash: true` | GitHub Pages sirve `/en/services/index.html`; sin esto los enlaces internos rompen |
| Diccionario TS en vez de next-intl | Dos idiomas, sitio estatico. Cero runtime y el build falla si falta una traduccion |
| Hooks propios en vez de Framer Motion | Solo necesitabamos scroll progress. Ahorra ~40 KB de JS |
| Lightbox propio en vez de libreria | Solo necesitabamos Escape, flechas y foco |
| `robots.ts` permite GPTBot/PerplexityBot/ClaudeBot | Para un negocio local queremos que la IA nos cite, no bloquearla |

---

## 4. Que se hizo de SEO y GEO

**SEO tecnico**
- Metadata por pagina con canonical y `hreflang` en/es/x-default.
- `sitemap.xml` con alternates por idioma; `robots.txt` con el sitemap.
- Un `<h1>` por pagina, jerarquia de encabezados correcta.
- 10 landings de servicio (5 × 2 idiomas), cada una con `Service` +
  `OfferCatalog` + `FAQPage` + `BreadcrumbList`.
- `GeneralContractor` + `HomeAndConstructionBusiness` en el layout, con
  `hasCredential` apuntando a la licencia de la CSLB y `areaServed`.
- `ImageGallery` con las 63 fotos y sus captions en `/projects`.
- `FAQPage` en home, about, contacto y cada servicio.
- Todas las imagenes con `alt` real y descriptivo.

**GEO (que un LLM pueda citar el sitio)**
- `AnswerBlock`: cada pagina abre con un parrafo autocontenido que responde
  la pregunta obvia sin depender del contexto anterior.
- Datos concretos y verificables ("licencia clase B #1127045", "fianza de
  $25,000", "63 fotos de obra propia") en vez de adjetivos.
- `/llms.txt` con el resumen del negocio en texto plano — incluyendo una
  seccion explicita de **lo que el sitio NO afirma**, para que un modelo no
  rellene los huecos por su cuenta.
- Rastreadores de IA permitidos explicitamente en `robots.txt`.
- Todo el JSON-LD se renderiza en el HTML estatico, no por JS.

**Rendimiento**
- 103 KB de JS compartido; 1-7 KB por pagina.
- Fuentes con `next/font` (self-hosted en build, sin request a Google).
- Las 63 fotos en WebP a 1600px: ~13 MB en total, con `loading="lazy"` y
  `sizes` correcto, asi que una visita a la galeria descarga solo lo visible.
- Parallax apagado bajo 768px y con `prefers-reduced-motion`.
- Solo se anima `transform` y `opacity`.

---

## 5. Trampas conocidas

1. **No borres `scripts/postbuild.mjs` del script de build.** Sin
   `.nojekyll`, GitHub Pages borra `/_next` y el sitio sale sin CSS.
2. **Nunca importes `next/image` directo; usa `@/components/site-image`.**
   Con `images.unoptimized` el loader devuelve el `src` tal cual y **no**
   antepone el `basePath`. En Pages eso deja todas las imagenes en 404
   mientras el CSS y el JS cargan bien, o sea que el sitio "carga pero sin
   fotos" y parece un problema de assets.
3. **`NEXT_PUBLIC_SITE_URL` es solo el origen.** `absoluteUrl()` concatena
   `BASE_PATH`; si metes el basePath tambien en SITE_URL, los canonical, el
   hreflang, el sitemap y la og:image salen con la ruta duplicada.
4. **Una pagina canonica termina en `/`.** El sitio corre con
   `trailingSlash: true` y `absoluteUrl()` agrega la barra a las rutas (no a
   los archivos).
5. **Los titulos de `i18n.ts` ya traen la marca.** `buildMetadata` usa
   `title: { absolute }` para que el `template` del layout no la duplique.
   Si agregas un titulo nuevo sin la marca, el helper se la pone.
6. **`href()` debe devolver siempre ruta absoluta.**
7. **Tailwind v4 no tiene `tailwind.config.js`.** Los tokens estan en
   `@theme inline` dentro de `src/app/globals.css`.
8. **Los diccionarios EN y ES estan acoplados por tipos.** Agregar una clave
   en uno obliga a agregarla en el otro. Es a proposito. Ojo: el tipo se
   deriva del objeto **ingles**, y ese objeto **no** lleva `as const` (con
   `as const` los literales del ingles rompen el español).
9. **`next.config.mjs` tiene `ignoreBuildErrors: false`.** Dejalo asi.
10. **El escudo de la marca es navy.** Sobre el header navy desaparece; por
    eso `Logo tone="light"` lo mete en una pastilla clara.

---

## 6. Prompt sugerido para arrancar en Claude Code

```
Trabajas en el repo de Cali Luxury Builders, un contratista general de
construccion con licencia clase B (CSLB #1127045) en el condado de
Riverside, California. Es un sitio Next.js 15 estatico (output: export),
bilingue EN/ES, publicado en GitHub Pages.

Antes de tocar nada, lee CLAUDE.md (reglas y arquitectura) y HANDOFF.md
(estado real y pendientes priorizados).

Reglas duras:
- Solo se publica dato verificado. Direccion, correo, horario, años de
  experiencia, precios y testimonios NO estan confirmados: viven como null
  en src/lib/site.ts y el sitio los omite. No los inventes ni los deduzcas.
- Ninguna imagen de stock. Las 63 fotos son obra real del cliente.
- Importa las imagenes de @/components/site-image, nunca de next/image.
- Manten EN y ES sincronizados; el build falla si falta una traduccion.
- Mobile first real, y no metas librerias de animacion.
```
