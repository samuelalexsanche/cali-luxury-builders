import Link from "next/link";

import { DEFAULT_LOCALE, href } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";

/**
 * 404 de Next. Ojo: en GitHub Pages el 404 que ve el usuario es el
 * `out/404.html` que genera `scripts/postbuild.mjs`, con estilo propio
 * inline y sin depender del bundle. Este archivo existe para que
 * `next build` no se queje y para el modo dev.
 */
export default function NotFound() {
  const dict = getDictionary(DEFAULT_LOCALE);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "2rem",
          background: "#042334",
          color: "#fff",
          fontFamily: "system-ui, -apple-system, sans-serif",
          textAlign: "center",
        }}
      >
        <main>
          <h1 style={{ fontSize: "clamp(2rem,6vw,3.5rem)", margin: 0 }}>
            {dict.notFound.title}
          </h1>
          <p style={{ color: "rgba(255,255,255,.7)", maxWidth: "34rem" }}>
            {dict.notFound.body}
          </p>
          <Link
            href={href(DEFAULT_LOCALE)}
            style={{
              display: "inline-block",
              marginTop: "1.5rem",
              padding: "0.85rem 1.75rem",
              borderRadius: "999px",
              background: "#ccac39",
              color: "#042334",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            {dict.nav.home}
          </Link>
        </main>
      </body>
    </html>
  );
}
