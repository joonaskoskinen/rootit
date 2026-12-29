"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { RequestReviewButton } from "@/components/request-review-button"
import { cn } from "@/lib/utils"

const articles = [
  {
    id: 1,
    title: "WordPress-sivusto ei toimi? Näin selvität yleisimmät ongelmat",
    description: "WordPress on suosittu, mutta välillä se temppuilee. Käymme läpi tyypillisimmät ongelmat: valkoinen ruutu, hitaus, päivitykset ja lisäosat. Opit tunnistamaan ongelman ja saat selkeät ohjeet ensiapuun.",
    category: "WordPress",
    readTime: "8 min",
    href: "/artikkelit/wordpress-ei-toimi",
  },
  {
    id: 2,
    title: "Miksi sivusto on hidas ja miksi se maksaa asiakkaita?",
    description: "Kävijä ei odota. Jos sivu ei ehdi näyttää mitään muutamassa sekunnissa, suurin osa lähtee pois. Käymme läpi yleisimmät syyt hitauteen ja mistä korjaus kannattaa aloittaa.",
    category: "Nopeus",
    readTime: "6 min",
    href: "/artikkelit/sivun-nopeus",
  },
  {
    id: 3,
    title: "Domain ja DNS: Mitä ne ovat ja miksi ne ovat tärkeitä?",
    description: "Domain on verkkosivusi osoite ja DNS ohjaa liikenteen oikeaan paikkaan. Kerromme yksinkertaisesti miten ne toimivat, mitä virheitä kannattaa välttää ja milloin kannattaa pyytää apua.",
    category: "Domain & DNS",
    readTime: "7 min",
    href: "/artikkelit/domain-ja-dns",
  },
  {
    id: 4,
    title: "Verkkosivujen tietoturva: 5 asiaa jotka jokaisen pitäisi tietää",
    description: "Tietoturva ei ole vain suurten yritysten asia. Käymme läpi viisi perusasiaa: SSL-sertifikaatti, päivitykset, salasanat, varmuuskopiot ja käyttöoikeudet. Pienetkin toimet tekevät ison eron.",
    category: "Tietoturva",
    readTime: "5 min",
    href: "/artikkelit/verkkosivujen-tietoturva",
  },
  {
    id: 5,
    title: "Miksi kotisivu ei tuo yhteydenottoja? 6 yleistä syytä",
    description: "Sivulla on kävijöitä, mutta yhteydenottoja ei tule? Käymme läpi kuusi yleisintä syytä, jotka estävät kävijää ottamasta yhteyttä - ja mistä korjaus kannattaa aloittaa.",
    category: "Konversio",
    readTime: "7 min",
    href: "/artikkelit/sivu-ei-tuo-yhteydenottoja",
  },
]

const CATEGORIES = ["Kaikki", ...Array.from(new Set(articles.map((article) => article.category)))] as const

const FOLLOW_POINTS = [
  "Käytännön neuvoja, ei teoriaa teorian vuoksi",
  "Selkeä kieli ilman turhaa teknistä jargonia",
  "Oikeiden ongelmien ratkaisuja oikeilta asiakkailta",
  "Vinkit päivitetään ajantasaisiksi säännöllisesti",
]

export function ArticlesContent() {
  const [category, setCategory] = useState<string>("Kaikki")

  const visible = useMemo(
    () => (category === "Kaikki" ? articles : articles.filter((article) => article.category === category)),
    [category],
  )

  return (
    <>
      <section className="pb-12 pt-28 sm:pb-16 sm:pt-36">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <p className="eyebrow">Artikkelit</p>
          <h1 className="mt-7 max-w-3xl text-balance text-5xl leading-[0.98] text-foreground sm:text-6xl lg:text-7xl">
            Käytännön neuvoja <span className="headline-italic">verkkosivuihin</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-muted-foreground">
            Ajankohtaisia vinkkejä ja oppaita siihen, että verkkosivu toimii, latautuu nopeasti ja tuo yhteydenottoja. Selkeällä kielellä ilman turhaa teknistä jargonia.
          </p>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Suodata artikkelit aiheen mukaan">
              {CATEGORIES.map((item) => {
                const isActive = category === item
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    aria-pressed={isActive}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm transition-colors duration-200",
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                    )}
                  >
                    {item}
                  </button>
                )
              })}
            </div>
            <p aria-live="polite" className="text-sm text-muted-foreground">
              {visible.length} {visible.length === 1 ? "artikkeli" : "artikkelia"}
            </p>
          </div>

          <div key={category} className="panel-enter mt-2">
            {visible.map((article) => (
              <Link
                key={article.id}
                href={article.href}
                className="group grid gap-4 rounded-xl border-b border-border py-8 transition-colors hover:bg-card/70 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-10 sm:px-4 sm:py-9"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    <span className="text-accent">{article.category}</span>
                    <span className="h-px w-4 bg-border" aria-hidden="true" />
                    <span>{article.readTime} lukuaika</span>
                  </div>
                  <h2 className="mt-4 max-w-2xl text-2xl leading-[1.1] text-foreground transition-colors group-hover:text-accent sm:text-3xl">
                    {article.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground">
                    {article.description}
                  </p>
                </div>
                <ArrowRight className="arrow-slide hidden size-5 text-muted-foreground transition-colors group-hover:text-foreground sm:block" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <h2 className="max-w-md text-balance text-4xl leading-[1.02] text-foreground sm:text-5xl">
              Miksi seurata <span className="headline-italic">tätä sivua?</span>
            </h2>
            <div>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                Päivitän sivua säännöllisesti uusilla artikkeleilla ja vinkeillä. Sisältö perustuu oikeisiin tilanteisiin, joita kohtaan asiakkaiden kanssa päivittäin. Tavoite on auttaa välttämään yleisimmät sudenkuopat ja säästämään aikaa.
              </p>
              <ul className="mt-7 grid gap-3 border-t border-border pt-7 sm:grid-cols-2">
                {FOLLOW_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-foreground">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <p className="eyebrow">Yhteydenotto</p>
          <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h2 className="max-w-2xl text-balance text-5xl leading-[0.96] text-foreground sm:text-6xl">
              Tarvitsetko apua <span className="headline-italic">verkkosivun kanssa?</span>
            </h2>
            <div className="max-w-md">
              <p className="text-base leading-relaxed text-muted-foreground">
                Artikkelit auttavat ymmärtämään ongelmia, mutta joskus on helpompaa pyytää apua. Kerro tarpeestasi ja palaamme asiaan vuorokauden sisällä.
              </p>
              <RequestReviewButton label="Ota yhteyttä" className="mt-7" />
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Artikkelit | Sivusi.com",
            description: "Käytännön neuvoja verkkosivun toimivuuteen, nopeuteen ja siihen, että sivu tuo yhteydenottoja.",
            url: "https://sivusi.com/artikkelit",
            publisher: {
              "@type": "Organization",
              name: "Sivusi.com",
              url: "https://sivusi.com",
            },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: articles.map((article, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: article.title,
                description: article.description,
                url: `https://sivusi.com${article.href}`,
              })),
            },
          }),
        }}
      />
    </>
  )
}
