#!/usr/bin/env node
/**
 * Post-build para GitHub Pages.
 *
 * Hace tres cosas que Next con output:'export' no puede hacer solo:
 *
 *  1. out/.nojekyll — sin esto, GitHub Pages ejecuta Jekyll, que ignora
 *     cualquier carpeta que empiece con guion bajo. Es decir: borraria
 *     /_next entero y el sitio se veria sin CSS ni JS. Es el error #1
 *     al publicar Next en Pages.
 *
 *  2. out/index.html — el sitio vive en /en y /es; la raiz necesita una
 *     puerta de entrada que detecte el idioma del navegador y redirija.
 *     Incluye <link rel="alternate" hreflang> y enlaces visibles para que
 *     funcione sin JS y para que el crawler siga ambos idiomas.
 *
 *  3. out/404.html — GitHub Pages sirve este archivo en cualquier ruta que
 *     no exista. Va con estilo propio inline (no depende del bundle).
 *
 *  4. out/CNAME — solo si defines CUSTOM_DOMAIN.
 */

import { writeFile, mkdir, access } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "out");

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://caliluxurybuilders.com"
).replace(/\/$/, "");
const CUSTOM_DOMAIN = process.env.CUSTOM_DOMAIN || "";

try {
  await access(out);
} catch {
  console.error("[postbuild] No existe /out. Corre `next build` primero.");
  process.exit(1);
}

await mkdir(out, { recursive: true });

// 1. .nojekyll
await writeFile(join(out, ".nojekyll"), "");

// 2. index.html raiz con deteccion de idioma
const rootIndex = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cali Luxury Builders</title>
<meta name="description" content="Licensed California general building contractor in Riverside County. CSLB License #1127045.">
<link rel="canonical" href="${SITE_URL}${BASE_PATH}/en/">
<link rel="alternate" hreflang="en" href="${SITE_URL}${BASE_PATH}/en/">
<link rel="alternate" hreflang="es" href="${SITE_URL}${BASE_PATH}/es/">
<link rel="alternate" hreflang="x-default" href="${SITE_URL}${BASE_PATH}/en/">
<meta http-equiv="refresh" content="0; url=${BASE_PATH}/en/">
<script>
  // Respeta el idioma del navegador. Si es ingles va a /en, si no a /es.
  (function () {
    var lang = (navigator.language || "es").toLowerCase();
    var target = lang.indexOf("es") === 0 ? "es" : "en";
    location.replace("${BASE_PATH}/" + target + "/");
  })();
</script>
<style>
  body{margin:0;display:grid;place-items:center;min-height:100vh;
       font-family:system-ui,-apple-system,sans-serif;background:#042334;color:#ffffff}
  a{color:#ccac39;font-weight:600}
</style>
</head>
<body>
  <main>
    <p>Cali Luxury Builders</p>
    <p><a href="${BASE_PATH}/en/">English</a> &middot; <a href="${BASE_PATH}/es/">Espanol</a></p>
  </main>
</body>
</html>
`;
await writeFile(join(out, "index.html"), rootIndex);

// 3. 404.html
const notFound = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Page not found | Cali Luxury Builders</title>
<style>
  :root{color-scheme:light}
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;display:grid;place-items:center;padding:2rem;
       font-family:system-ui,-apple-system,"Segoe UI",sans-serif;
       background:#042334;color:#ffffff;text-align:center}
  .rule{height:6px;width:120px;margin:0 auto 2rem;border-radius:99px;
        background:linear-gradient(90deg,#ccac39,#e1d49f,#ccac39)}
  h1{font-size:clamp(2rem,6vw,3.5rem);margin:0 0 .5rem;line-height:1.05}
  p{color:rgba(255,255,255,.65);max-width:34rem;margin:0 auto 2rem;line-height:1.6}
  .actions{display:flex;gap:.75rem;justify-content:center;flex-wrap:wrap}
  a{display:inline-flex;align-items:center;height:48px;padding:0 1.75rem;
    border-radius:99px;text-decoration:none;font-weight:600}
  .primary{background:#ccac39;color:#042334}
  .ghost{border:2px solid rgba(255,255,255,.25);color:#fff}
</style>
</head>
<body>
  <main>
    <div class="rule"></div>
    <h1>Page not found</h1>
    <p>We couldn't find that page. / No encontramos esa pagina.</p>
    <div class="actions">
      <a class="primary" href="${BASE_PATH}/en/">Home</a>
      <a class="ghost" href="${BASE_PATH}/en/projects/">Our work</a>
    </div>
  </main>
</body>
</html>
`;
await writeFile(join(out, "404.html"), notFound);

// 4. CNAME para dominio propio
if (CUSTOM_DOMAIN) {
  await writeFile(join(out, "CNAME"), `${CUSTOM_DOMAIN}\n`);
  console.log(`[postbuild] CNAME -> ${CUSTOM_DOMAIN}`);
}

console.log("[postbuild] .nojekyll, index.html y 404.html generados en /out");
