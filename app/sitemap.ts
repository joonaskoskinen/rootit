import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://sivusi.com'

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
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...['verkkosivut-pienyritykselle', 'verkkosivujen-uudistus', 'verkkosivujen-yllapito', 'verkkosivujen-korjaus'].map((slug) => ({
      url: `${baseUrl}/palvelut/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    {
      url: `${baseUrl}/artikkelit`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...articles.map((slug) => ({
      url: `${baseUrl}/artikkelit/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${baseUrl}/tietosuoja`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ] 
}
