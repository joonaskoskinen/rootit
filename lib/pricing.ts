export const VAT_RATE = 0.255
export const VAT_LABEL = "25,5 %"

// VAT as tenths of a percent (255 = 25,5 %) keeps cent rounding exact for integer math.
const VAT_TENTHS = Math.round(VAT_RATE * 1000)

const eurFormatter = new Intl.NumberFormat("fi-FI", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatEur(amount: number): string {
  return eurFormatter.format(amount).replace(/\u00a0/g, " ")
}

export type PriceInfo = {
  net: number
  gross: number
  /** e.g. "149 €" (alv 0 %) */
  netText: string
  /** e.g. "187,00 €" (sis. ALV 25,5 %) */
  grossText: string
}

function makePrice(net: number): PriceInfo {
  // Work in cents so half-cent VAT results (e.g. 149 € * 1,255 = 186,995 €) round up reliably.
  const netCents = Math.round(net * 100)
  const grossCents = Math.round((netCents * (1000 + VAT_TENTHS)) / 1000)
  const gross = grossCents / 100
  return {
    net,
    gross,
    netText: `${net} €`,
    grossText: formatEur(gross),
  }
}

export type PackageInfo = {
  id: string
  name: string
  price: PriceInfo
  from?: boolean
  popular?: boolean
  summary: string
  features: string[]
}

export const ONE_TIME_PACKAGES: PackageInfo[] = [
  {
    id: "startti",
    name: "Startti",
    price: makePrice(149),
    summary: "Yksisivuinen sivusto, joka kertoo yrityksestäsi ja ohjaa yhteydenottoihin.",
    features: ["Yksisivuinen sivusto", "Mobiiliversio", "Yhteydenottolomake", "Perus-SEO", "1 korjauskierros"],
  },
  {
    id: "yritys",
    name: "Yritys",
    price: makePrice(399),
    popular: true,
    summary: "Selkeä usean sivun sivusto pienyritykselle.",
    features: [
      "Enintään 5 sivua",
      "Mobiiliversio",
      "Yhteydenottolomake",
      "Perus-SEO ja GEO-pohja",
      "2 korjauskierrosta",
    ],
  },
  {
    id: "laaja",
    name: "Laaja",
    price: makePrice(899),
    summary: "Laajempi sivusto, jonka sisältöjä voit päivittää itse.",
    features: [
      "Enintään 12 sivua",
      "Mobiiliversio",
      "Yhteydenottolomake",
      "Sisällönhallinta",
      "Perus-SEO ja GEO-pohja",
      "2 korjauskierrosta",
    ],
  },
  {
    id: "uudistus",
    name: "Sivujen uudistus",
    price: makePrice(299),
    from: true,
    summary: "Vanhojen sivujen uudistus: ilme, rakenne, nopeus ja mobiilikäyttö.",
    features: ["Enintään 5 sivua", "Ilme, rakenne, nopeus ja mobiilikäyttö"],
  },
]

export const MONTHLY_PACKAGES: PackageInfo[] = [
  {
    id: "yllapito",
    name: "Ylläpito",
    price: makePrice(19),
    summary: "Sivusto pysyy kunnossa ja ajan tasalla.",
    features: ["Hosting", "Varmuuskopiot", "Päivitykset", "30 min muutoksia kuukaudessa"],
  },
  {
    id: "seo",
    name: "SEO",
    price: makePrice(99),
    summary: "Hakukonenäkyvyyden kehittäminen ja seuranta.",
    features: ["Seuranta", "Tekniset korjaukset", "1 sisältö kuukaudessa", "Raportti"],
  },
  {
    id: "geo",
    name: "GEO",
    price: makePrice(99),
    summary: "Näkyvyys tekoälyhauissa ja niiden vastauksissa.",
    features: ["Tekoälynäkyvyyden seuranta", "Sisältöjen kehitys", "Raportti"],
  },
  {
    id: "seo-geo",
    name: "SEO + GEO",
    price: makePrice(149),
    summary: "Hakukone- ja tekoälynäkyvyys yhdessä paketissa.",
    features: ["SEO-paketin sisällöt", "GEO-paketin sisällöt", "Yhteinen seuranta ja raportti"],
  },
]

export const HOURLY_RATE = makePrice(49)

export const COMPARISON_COLUMNS = ["Startti", "Yritys", "Laaja"] as const

export type ComparisonValue = boolean | string

export const COMPARISON_ROWS: { label: string; values: [ComparisonValue, ComparisonValue, ComparisonValue] }[] = [
  { label: "Sivuja enintään", values: ["1", "5", "12"] },
  { label: "Mobiiliversio", values: [true, true, true] },
  { label: "Yhteydenottolomake", values: [true, true, true] },
  { label: "Perus-SEO", values: [true, true, true] },
  { label: "GEO-pohja", values: [false, true, true] },
  { label: "Sisällönhallinta", values: [false, false, true] },
  { label: "Korjauskierrokset", values: ["1", "2", "2"] },
]

export function findPackage(id: string): PackageInfo {
  const found = [...ONE_TIME_PACKAGES, ...MONTHLY_PACKAGES].find((pkg) => pkg.id === id)
  if (!found) {
    throw new Error(`Unknown package: ${id}`)
  }
  return found
}
