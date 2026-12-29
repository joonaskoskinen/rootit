import { SITE_NAME, SITE_URL } from '@/lib/site-config'

const PUBLISHED = '2026-12-02'
const MODIFIED = '2026-12-28'

type ArticleSchemaProps = {
  title: string
  description: string
  url: string
}

export function ArticleSchema({ title, description, url }: ArticleSchemaProps) {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: title,
        description,
        url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        datePublished: PUBLISHED,
        dateModified: MODIFIED,
        inLanguage: 'fi-FI',
        author: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
        publisher: {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: SITE_NAME,
          url: SITE_URL,
          logo: { '@type': 'ImageObject', url: `${SITE_URL}/sivusi-icon.png` },
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Etusivu', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Artikkelit', item: `${SITE_URL}/artikkelit` },
          { '@type': 'ListItem', position: 3, name: title, item: url },
        ],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
