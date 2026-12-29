import { ARTICLES, CONTACT_EMAIL, FAQS, PRICING, SERVICES, SITE_NAME, SITE_URL } from '@/lib/site-config'

export const dynamic = 'force-static'

const SERVICE_URLS: Record<keyof typeof SERVICES, string> = {
  'verkkosivut-pienyritykselle': `${SITE_URL}/palvelut/verkkosivut-pienyritykselle`,
  'verkkosivujen-uudistus': `${SITE_URL}/palvelut/verkkosivujen-uudistus`,
  'verkkosivujen-yllapito': `${SITE_URL}/palvelut/verkkosivujen-yllapito`,
  'verkkosivujen-korjaus': `${SITE_URL}/palvelut/verkkosivujen-korjaus`,
}

function formatPrice(service: (typeof SERVICES)[keyof typeof SERVICES]) {
  return service.price.unit
    ? `${service.price.minPrice} € + alv / ${service.price.unit}`
    : `${service.price.minPrice} € + alv`
}

export function GET() {
  const services = Object.entries(SERVICES)
    .map(([slug, service]) => {
      const priceNote = service.description.includes('€') ? '' : ` Hinta: ${formatPrice(service)}.`
      return `- [${service.title}](${SERVICE_URLS[slug as keyof typeof SERVICES]}): ${service.description}${priceNote}`
    })
    .join('\n')

  const faqs = FAQS.map((item) => `### ${item.q}\n${item.a}`).join('\n\n')

  const articles = ARTICLES.map(
    (article) => `- [${article.title}](${SITE_URL}/artikkelit/${article.slug}): ${article.description}`,
  ).join('\n')

  const body = `# ${SITE_NAME}

> Sivusi.com suunnittelee ja toteuttaa verkkosivut pienyrityksille, yrittäjille ja yhdistyksille sekä uudistaa vanhentuneet sivustot nykyaikaisiksi. Verkkosivut ja uudistus alkavat ${PRICING.websites.from} € + alv. Palvelu toimii etänä koko Suomessa, ja yhteyden saa suoraan tekijältä.

## Yhteystiedot

- Verkkosivu: ${SITE_URL}
- Sähköposti: ${CONTACT_EMAIL}
- Palvelualue: Suomi (etänä)
- Kielet: suomi

## Palvelut ja hinnat

${services}

## Usein kysytyt kysymykset

${faqs}

## Artikkelit

${articles}

## Tärkeimmät sivut

- [Etusivu](${SITE_URL}): verkkosivujen suunnittelu, toteutus ja uudistus
- [Artikkelit](${SITE_URL}/artikkelit): käytännön neuvoja verkkosivuihin
- [Tietosuoja](${SITE_URL}/tietosuoja): tietosuojaseloste
`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
