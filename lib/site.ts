export const SITE = {
  name: "Sivusi.com",
  shortName: "Sivusi",
  url: "https://sivusi.com",
  email: "info@sivusi.com",
  description:
    "Sivusi.com suunnittelee ja uudistaa nettisivut sekä kehittää näkyvyyttä hakukoneissa (SEO) ja tekoälyhauissa (GEO). Ilmainen kartoitus 0 €, ei sido mihinkään.",
  tagline: "Nettisivut, SEO ja GEO. Sivut, jotka tekevät työnsä.",
} as const

export type NavItem = { href: string; label: string; short?: string }

export const SERVICES_NAV: NavItem[] = [
  { href: "/nettisivut", label: "Nettisivut" },
  { href: "/sivujen-uudistus", label: "Sivujen uudistus", short: "Uudistus" },
  { href: "/seo", label: "SEO" },
  { href: "/geo", label: "GEO" },
  { href: "/yllapito", label: "Ylläpito" },
]

export const MAIN_NAV: NavItem[] = [
  ...SERVICES_NAV,
  { href: "/hinnat", label: "Hinnat" },
  { href: "/meista", label: "Meistä" },
]

export const COMPANY_NAV: NavItem[] = [
  { href: "/hinnat", label: "Hinnat" },
  { href: "/meista", label: "Meistä" },
  { href: "/yhteystiedot", label: "Yhteystiedot" },
  { href: "/tietosuojaseloste", label: "Tietosuojaseloste" },
]

export const CTA_LABEL = "Pyydä ilmainen kartoitus"
export const CTA_SHORT_LABEL = "Ilmainen kartoitus"
export const CTA_MICROCOPY = "Ilmainen kartoitus 0 €, ei sido mihinkään."
