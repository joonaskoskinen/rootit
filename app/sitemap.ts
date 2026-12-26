import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://sivusi.com'
  const now = new Date()

  const servicePages = ['nettisivut', 'uudistus', 'seo', 'geo', 'yllapito']

  const staticPages = [
    { path: '/hinnat', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/meista', priority: 0.5, changeFrequency: 'monthly' as const },
    { path: '/yhteystiedot', priority: 0.6, changeFrequency: 'yearly' as const },
    { path: '/tietosuoja', priority: 0.3, changeFrequency: 'yearly' as const },
  ]

  const articles = [
    'wordpress-ei-toimi',
    'sivun-nopeus',
    'domain-ja-dns',
    'verkkosivujen-tietoturva',
    'sivu-ei-tuo-yhteydenottoja',
  ]

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...servicePages.map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...staticPages.map((page) => ({
      url: `${baseUrl}${page.path}`,
      lastModified: now,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    {
      url: `${baseUrl}/artikkelit`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...articles.map((slug) => ({
      url: `${baseUrl}/artikkelit/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
