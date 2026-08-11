#!/usr/bin/env node
/**
 * Descarga y optimiza las fotos del sitio.
 *
 * De donde salen: el sitio anterior de Cali Luxury Builders (hecho en un
 * constructor de paginas) tenia una biblioteca de medios con 213 fotos de
 * obra propias, de las cuales la galeria solo mostraba 3 imagenes de stock
 * etiquetadas "Future project". `scripts/assets.manifest.json` guarda el
 * mapa origen -> destino de las que se curaron para este sitio.
 *
 * Uso:
 *   npm i -D sharp
 *   npm run assets:fetch
 *
 * Opcional: si tienes las originales en local (mas rapido, sin red)
 *   ASSETS_CACHE=/ruta/a/originales npm run assets:fetch
 * El cache se busca por el nombre de archivo final sin extension.
 *
 * El script es idempotente: si el destino ya existe y es mas nuevo que el
 * manifiesto, no lo vuelve a bajar.
 */

import { mkdir, writeFile, access, stat, readFile, readdir } from "node:fs/promises";
import { dirname, join, basename } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = join(root, "scripts", "assets.manifest.json");

let sharp;
try {
  ({ default: sharp } = await import("sharp"));
} catch {
  console.error(
    "[assets] Falta sharp. Instalalo con:\n  npm i -D sharp\n(no es dependencia de produccion: solo se usa aqui)",
  );
  process.exit(1);
}

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const cacheDir = process.env.ASSETS_CACHE || "";

/** Indexa el cache local por "indice de origen" para poder reutilizarlo. */
let cacheIndex = null;
async function fromCache(asset) {
  if (!cacheDir) return null;
  if (!cacheIndex) {
    try {
      const files = await readdir(cacheDir);
      cacheIndex = new Map(
        files.map((f) => [f.replace(/\.[^.]+$/, "").replace(/^0+/, ""), join(cacheDir, f)]),
      );
    } catch {
      cacheIndex = new Map();
    }
  }
  const key = String(asset._source_index ?? "");
  const hit = cacheIndex.get(key.replace(/^0+/, ""));
  if (!hit) return null;
  return readFile(hit);
}

async function download(url) {
  const res = await fetch(url, {
    headers: { "user-agent": "Mozilla/5.0 (asset fetch)" },
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

let ok = 0;
let failed = 0;
let skipped = 0;

for (const asset of manifest.assets) {
  const dest = join(root, asset.to);
  await mkdir(dirname(dest), { recursive: true });

  // Idempotencia: no rehacer lo que ya esta y es mas nuevo que el manifiesto.
  try {
    const [d, m] = await Promise.all([stat(dest), stat(manifestPath)]);
    if (d.mtimeMs > m.mtimeMs) {
      skipped++;
      continue;
    }
  } catch {
    /* no existe todavia: seguimos */
  }

  try {
    const input = (await fromCache(asset)) ?? (await download(asset.from));
    const pipeline = sharp(input)
      .rotate() // respeta la orientacion EXIF de las fotos de celular
      .resize({ width: asset.width, withoutEnlargement: true });

    if (dest.endsWith(".png")) {
      await pipeline.png({ compressionLevel: 9 }).toFile(dest);
    } else if (dest.endsWith(".jpg")) {
      await pipeline.jpeg({ quality: 82, mozjpeg: true }).toFile(dest);
    } else {
      await pipeline.webp({ quality: 78, effort: 5 }).toFile(dest);
    }

    ok++;
    console.log(`[assets] OK  ${asset.to}`);
  } catch (error) {
    failed++;
    console.error(`[assets] ERR ${asset.to} — ${error.message}`);
  }
}

/**
 * Derivados. La og:image tiene que ser 1200x630 exactos y recortados, cosa
 * que no sale de un simple `resize` por ancho — por eso va aparte y no como
 * una entrada mas del manifiesto.
 */
for (const d of manifest.derived ?? []) {
  const from = join(root, d.from);
  const to = join(root, d.to);
  try {
    await access(from);
    await mkdir(dirname(to), { recursive: true });
    await sharp(from)
      .resize(d.width, d.height, { fit: "cover", position: "attention" })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(to);
    console.log(`[assets] OK  ${d.to} (derivada de ${basename(d.from)})`);
    ok++;
  } catch (error) {
    failed++;
    console.error(`[assets] ERR ${d.to} — ${error.message}`);
  }
}

console.log(
  `\n[assets] ${ok} generadas, ${skipped} ya estaban, ${failed} con error.`,
);

if (failed) process.exitCode = 1;

// Deja constancia de cuando se corrio, para saber si /public esta al dia.
await writeFile(
  join(root, "public", "images", ".assets-stamp"),
  `${new Date().toISOString()} — ${ok + skipped}/${manifest.assets.length}\n`,
);
