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
    nav: "Hakukoneoptimointi",
    title: "Hakukoneoptimointi",
    description: "Otsikot, rakenne ja tekninen pohja kuntoon, jotta hakukoneet löytävät sivusi.",
  },
  {
    href: "/geo",
    nav: "Tekoälyhaut",
    title: "Tekoälyhaut",
    description: "Sivuston tiedot selkeästi myös tekoälyn vastauksiin.",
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
    features: ["1 sivu", "Mobiiliversio ja lomake", "Hakukoneiden perusteet", "Julkaisu ja opastus"],
  },
  {
    name: "Yritys",
    price: "399 €",
    badge: "Suosituin",
    highlighted: true,
    features: ["Jopa 5 sivua", "Hakukoneoptimointi ja tekoälyhaut"],
  },
  {
    name: "Laaja",
    price: "899 €",
    features: ["Jopa 12 sivua", "Sisällönhallinta", "Hakukoneoptimointi ja tekoälyhaut"],
  },
]

export const EXTRAS = [
  "Sivujen uudistus alk. 299 €",
  "Ylläpito 19 €/kk",
  "Hakukoneoptimointi 99 €/kk",
  "Tekoälyhaut 99 €/kk",
  "Molemmat yhdessä 149 €/kk",
]

export const VAT_NOTE = "Hinnat alv 0 %. Yksityishenkilölle hintoihin lisätään alv 24 %."

export const FAQ_ITEMS = [
  {
    question: "Mitä ilmainen kartoitus sisältää?",
    answer:
      "Käyn sivustosi tai tarpeesi läpi ja kerron, mitä kannattaa tehdä ensin ja mitä se maksaa. Saat lyhyen yhteenvedon sähköpostiisi, eikä kartoitus sido sinua mihinkään.",
  },
  {
    question: "Kuinka kauan sivuston tekeminen kestää?",
    answer:
      "Yhden sivun sivusto valmistuu yleensä 1–2 viikossa ja laajempi sivusto 3–5 viikossa. Sovimme aikataulun aina etukäteen ennen kuin aloitan.",
  },
  {
    question: "Voinko päivittää sivuston sisältöä itse?",
    answer:
      "Kyllä, jos haluat. Laaja-paketissa on sisällönhallinta. Muissa tapauksissa teen muutokset puolestasi.",
  },
  {
    question: "Sisältyykö domain hintaan?",
    answer:
      "Ei. Domain ja mahdolliset muut ulkopuoliset palvelut veloitetaan erikseen. Autan tarvittaessa domainin hankinnassa ja käyttöönotossa.",
  },
  {
    question: "Onko hinta alv 0 %?",
    answer:
      "Hinnat on ilmoitettu arvonlisäverottomina. Yksityishenkilölle hintoihin lisätään alv 24 %.",
  },
  {
    question: "Mitä tekoälyhaut tarkoittavat?",
    answer:
      "Tekoälyhaut ovat esimerkiksi ChatGPT:n tai Googlen tekoälyavustimen vastauksia, joissa tietoja haetaan suoraan sivustoilta. Rakennan sivulle selkeän sisällön ja rakenteen, josta tekoäly voi poimia yrityksesi oikeat tiedot.",
  },
  {
    question: "Onko ylläpito pakollinen?",
    answer: "Ei. Ylläpito on vapaaehtoinen kuukausipalvelu. Voit myös pyytää apua yksittäiseen asiaan.",
  },
]
