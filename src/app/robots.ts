import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";

/**
 * robots.txt
 *
 * Permitimos explicitamente a los rastreadores de buscadores generativos
 * (GPTBot, PerplexityBot, ClaudeBot, Google-Extended). Para un negocio local
 * queremos justo lo contrario de bloquearlos: que ChatGPT y Perplexity puedan
 * responder "contratista general con licencia en el condado de Riverside" citando este sitio.
 */
// Requerido con output:'export' (igual que en sitemap.ts).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "Claude-Web", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: "Applebot-Extended", allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
