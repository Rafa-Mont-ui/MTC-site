import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

// Data fixa: com Cache Components, `new Date()` durante o prerender exige
// marcação explícita de dado dinâmico. Atualize ao publicar mudanças.
const lastModified = "2026-12-05";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/servicos`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...services.map((s) => ({
      url: `${site.url}/servicos/${s.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
