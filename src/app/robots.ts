import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

// Semua mesin pencari dan bot pencarian AI (termasuk Google-Extended,
// OAI-SearchBot, PerplexityBot, ClaudeBot) diizinkan membaca situs ini.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
