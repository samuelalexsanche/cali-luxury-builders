/**
 * Inserta datos estructurados. Se renderiza en el servidor durante el
 * export estatico, asi que el JSON-LD esta en el HTML que reciben Google,
 * Bing y los rastreadores de los buscadores generativos — no depende de JS.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const payload = Array.isArray(data) ? data : [data];

  return (
    <>
      {payload.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          // El contenido es nuestro, generado en build. Escapamos "<" para
          // cerrar la puerta a cualquier inyeccion via datos del CMS futuro.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
