import type { MetadataRoute } from "next";
import { config } from "@/data/config";

// O blog fica fora enquanto só tiver o post de exemplo do template.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: config.site, changeFrequency: "monthly", priority: 1 },
    { url: `${config.site}/projects`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${config.site}/NatanKonig.pdf`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
