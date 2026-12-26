export const SITE_URL = "https://sivusi.com"
export const CONTACT_EMAIL = "joonas@sivusi.com"

export type ServiceSummary = {
  href: string
  nav: string
  title: string
  description: string
}

export const SERVICES: ServiceSummary[] = [
  {
    href: "/nettisivut",
    nav: "Nettisivut",
    title: "Uudet nettisivut",
    description: "Selkeä sivusto, joka toimii puhelimessa ja tuo yhteydenottoja.",
  },
  {
    href: "/uudistus",
    nav: "Uudistus",
    title: "Vanhojen sivujen uudistus",
    description: "Vanha sivusto nykyaikaiseen muotoon ilman, että osoite tai tuttu sisältö katoaa.",
  },
  {
    href: "/seo",
    nav: "SEO",
    title: "SEO",
    description: "Hakukoneiden perusta kuntoon: rakenne, otsikot ja tekninen pohja.",
  },
  {
    href: "/geo",
    nav: "GEO",
    title: "GEO",
    description: "Sivuston tiedot selkeästi myös tekoälyhakuja varten.",
  },
  {
    href: "/yllapito",
    nav: "Ylläpito",
    title: "Ylläpito",
    description: "Päivitykset, varmuuskopiot ja pienet muutokset sovitusti.",
  },
]

export type Package = {
  name: string
  price: string
  badge?: string
  highlighted?: boolean
  features: string[]
}

export const PACKAGES: Package[] = [
  {
    name: "Startti",
    price: "149 €",
    features: ["1 sivu", "Mobiiliversio", "Lomake", "Perus-SEO"],
  },
  {
    name: "Yritys",
    price: "399 €",
    badge: "Suosituin",
    highlighted: true,
    features: ["Jopa 5 sivua", "SEO- ja GEO-pohja"],
  },
  {
    name: "Laaja",
    price: "899 €",
    features: ["Jopa 12 sivua", "Sisällönhallinta", "SEO- ja GEO-pohja"],
  },
]

export const EXTRAS = [
  "Sivujen uudistus alk. 299 €",
  "Ylläpito 19 €/kk",
  "SEO 99 €/kk, GEO 99 €/kk, molemmat 149 €/kk",
]

export const FAQ_ITEMS = [
  {
    question: "Mitä ilmainen kartoitus sisältää?",
    answer:
      "Käyn sivustosi tai tarpeesi läpi ja kerron, mitä kannattaa tehdä ja mitä se maksaa. Kartoitus ei sido sinua mihinkään.",
  },
  {
    question: "Kuinka kauan sivuston tekeminen kestää?",
    answer:
      "Aikataulu sovitaan aina etukäteen ennen kuin aloitan. Kerron heti, jos aikatauluusi ei ole realistista vastata.",
  },
  {
    question: "Voinko päivittää sivuston sisältöä itse?",
    answer:
      "Kyllä, jos haluat. Laaja-paketissa on sisällönhallinta. Muissa tapauksissa teen muutokset puolestasi.",
  },
  {
    question: "Mitä GEO tarkoittaa?",
    answer:
      "GEO tarkoittaa sivuston valmistelua tekoälyn vastauksia varten. Rakennan sivulle selkeän sisällön ja rakenteen, josta tekoäly voi poimia yrityksesi oikeat tiedot.",
  },
  {
    question: "Onko ylläpito pakollinen?",
    answer: "Ei. Ylläpito on vapaaehtoinen kuukausipalvelu. Voit myös pyytää apua yksittäiseen asiaan.",
  },
]
