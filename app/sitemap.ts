import type { MetadataRoute } from "next"
import { SITE } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url
  const lastModified = new Date()

  const servicePages = [
    { path: "/nettisivut", priority: 0.9 },
    { path: "/sivujen-uudistus", priority: 0.9 },
    { path: "/seo", priority: 0.9 },
    { path: "/geo", priority: 0.9 },
    { path: "/yllapito", priority: 0.9 },
  ]

  const otherPages = [
    { path: "/hinnat", priority: 0.8 },
    { path: "/meista", priority: 0.5 },
    { path: "/yhteystiedot", priority: 0.6 },
    { path: "/tietosuojaseloste", priority: 0.2 },
  ]

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...[...servicePages, ...otherPages].map((page) => ({
      url: `${baseUrl}${page.path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: page.priority,
    })),
  ]
}
