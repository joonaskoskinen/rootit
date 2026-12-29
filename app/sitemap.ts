import type { MetadataRoute } from 'next'
import { ARTICLES, SERVICES, SITE_URL } from '@/lib/site-config'

const LAST_MODIFIED = new Date('2026-12-29')
const ARTICLE_MODIFIED = new Date('2026-12-28')

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...Object.keys(SERVICES).map((slug) => ({
      url: `${SITE_URL}/palvelut/${slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    {
      url: `${SITE_URL}/artikkelit`,
      lastModified: ARTICLE_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...ARTICLES.map((article) => ({
      url: `${SITE_URL}/artikkelit/${article.slug}`,
      lastModified: ARTICLE_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/tietosuoja`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
