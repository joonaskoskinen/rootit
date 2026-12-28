"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, Check, Globe, RefreshCw, Wrench } from "lucide-react"
import { RequestReviewButton } from "@/components/request-review-button"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Globe,
    title: "Uudet verkkosivut",
    description: "Suunnittelen ja rakennan yrityksellesi selkeät sivut, jotka kertovat mitä teet ja ohjaavat asiakkaat yhteydenottoon.",
    details: ["Suunnittelu", "Toteutus", "Julkaisu"],
    id: "verkkosivut",
    href: "/palvelut/verkkosivut-pienyritykselle",
    linkLabel: "Lue lisää",
  },
  {
    icon: RefreshCw,
    title: "Verkkosivujen uudistus",
    description: "Vanhentuneet sivut nykyaikaisiksi: uusi ilme, selkeämpi rakenne ja sujuvampi käyttö puhelimella.",
    details: ["Ulkoasu", "Rakenne", "Nopeus"],
    id: "uudistus",
    href: "/palvelut/verkkosivujen-uudistus",
    linkLabel: "Lue lisää",
  },
  {
    icon: Wrench,
    title: "Ylläpito ja korjaukset",
    description: "Hoidan pienet muutokset, päivitykset ja korjaukset, jotta sivusi pysyvät toimivina ja ajan tasalla.",
    details: ["Ylläpito", "Päivitykset", "Korjaukset"],
    id: "yllapito",
    href: "/palvelut/verkkosivujen-yllapito",
    linkLabel: "Tutustu ylläpitoon",
  },
]

const pricing = [
  {
    id: "sivut",
    label: "Uudet sivut & uudistus",
    price: "499 €",
    unit: "alkaen + alv",
    tag: "Kertatyö",
    description: "Suunnittelen ja toteutan sivut, jotka kertovat mitä teet ja ohjaavat kävijän yhteydenottoon.",
    includes: ["Suunnittelu ja rakenne", "Toteutus ja julkaisu", "Mobiiliystävällinen toteutus", "Hinta-arvio ennen aloitusta"],
    category: "Uudet verkkosivut",
  },
  {
    id: "yllapito",
    label: "Ylläpito",
    price: "29 €",
    unit: "/ kk alkaen + alv",
    tag: "Jatkuva",
    description: "Pidän sivusi toimivina ja ajan tasalla ilman, että sinun tarvitsee miettiä päivityksiä itse.",
    includes: ["Tekninen ylläpito", "Pienet sisältömuutokset", "Päivitykset ja korjaukset"],
    category: "Ylläpito ja päivitykset",
  },
  {
    id: "korjaukset",
    label: "Pienet korjaukset",
    price: "49 €",
    unit: "alkaen + alv",
    tag: "Kertatyö",
    description: "Yksittäinen sovittu korjaus ilman kuukausimaksua.",
    includes: ["Yksi sovittu korjaus", "Ei kuukausimaksua", "Hinta etukäteen"],
    category: "Rikki olevan sivuston korjaus",
  },
]

export function Services() {
  const [activePrice, setActivePrice] = useState(0)
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([])
  const selected = pricing[activePrice]

  function onTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return
    event.preventDefault()
    const last = pricing.length - 1
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % pricing.length
        : event.key === "ArrowLeft"
          ? (index - 1 + pricing.length) % pricing.length
          : event.key === "Home"
            ? 0
            : last
    setActivePrice(next)
    tabsRef.current[next]?.focus()
  }

  return (
    <section id="palvelut" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-3xl">
            <p className="eyebrow">01 — Palvelut</p>
            <h2 className="mt-6 text-balance text-4xl leading-[1.02] text-foreground sm:text-5xl lg:text-6xl">
              Missä voin <span className="headline-italic">auttaa?</span>
            </h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground">
            Uudet verkkosivut, vanhojen uudistus ja pitova ylläpito.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {services.map(({ icon: Icon, title, description, details, id, href, linkLabel }, index) => (
            <article
              key={title}
              id={id}
              className="group flex min-h-72 scroll-mt-24 flex-col rounded-2xl border border-border bg-card p-7 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-foreground/25 sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="font-serif text-2xl italic text-muted-foreground/70">{String(index + 1).padStart(2, "0")}</span>
                <Icon className="size-5 text-primary transition-transform duration-300 group-hover:-rotate-6" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="mt-10 text-2xl font-medium text-card-foreground">{title}</h3>
              <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-muted-foreground">{description}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-8 text-xs text-muted-foreground">
                {details.map((detail, detailIndex) => (
                  <span key={detail} className="flex items-center gap-2">
                    {detailIndex > 0 && <span className="text-muted-foreground/40" aria-hidden="true">/</span>}
                    {detail}
                  </span>
                ))}
              </div>
              <Link href={href} className="mt-6 inline-flex items-center gap-2 self-start text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                {linkLabel}
                <ArrowRight className="arrow-slide size-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          Onko nykyinen sivustosi rikki tai hidas?{" "}
          <Link href="/palvelut/verkkosivujen-korjaus" className="font-medium text-accent underline-offset-4 hover:underline">
            Pyydä maksuton kartoitus
          </Link>
        </p>

        <div id="hinnoittelu" className="mt-16 scroll-mt-28 border-t border-border pt-12 lg:mt-24 lg:pt-16">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="max-w-md">
              <p className="eyebrow">02 — Hinnoittelu</p>
              <h2 className="mt-6 text-balance text-4xl leading-[1.02] text-foreground sm:text-5xl">
                Mitä sivut <span className="headline-italic">maksavat?</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Kerron hinnan tai hinta-arvion ennen työn aloittamista. Jokainen projekti hinnoitellaan sivujen laajuuden ja sisällön mukaan.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Saat aina hinta-arvion etukäteen, eikä töitä aloiteta ilman hyväksyntääsi.
              </p>
              <RequestReviewButton label="Kysy lisää" variant="outline" className="mt-7" />
            </div>

            <div>
              <div
                role="tablist"
                aria-label="Hinnoitteluvaihtoehdot"
                className="grid grid-cols-1 gap-1 rounded-xl border border-border bg-card p-1 sm:grid-cols-3"
              >
                {pricing.map((option, index) => {
                  const isActive = index === activePrice
                  return (
                    <button
                      key={option.id}
                      ref={(node) => {
                        tabsRef.current[index] = node
                      }}
                      type="button"
                      role="tab"
                      id={`pricing-tab-${option.id}`}
                      aria-selected={isActive}
                      aria-controls={`pricing-panel-${option.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActivePrice(index)}
                      onKeyDown={(event) => onTabKeyDown(event, index)}
                      className={cn(
                        "rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors duration-200",
                        isActive
                          ? "bg-foreground text-background"
                          : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                      )}
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>

              <div
                key={selected.id}
                role="tabpanel"
                id={`pricing-panel-${selected.id}`}
                aria-labelledby={`pricing-tab-${selected.id}`}
                className="panel-enter mt-4 rounded-xl border border-border bg-card p-7 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-6">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">{selected.tag}</p>
                    <div className="mt-4 flex items-baseline gap-2">
                      <p className="font-serif text-5xl leading-none text-foreground sm:text-6xl">{selected.price}</p>
                      <p className="text-sm text-muted-foreground">{selected.unit}</p>
                    </div>
                    <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted-foreground">{selected.description}</p>
                  </div>
                  <RequestReviewButton
                    label="Pyydä tarjous"
                    category={selected.category}
                    className="w-full sm:w-auto"
                  />
                </div>
                <ul className="mt-7 grid gap-2.5 border-t border-border pt-6 sm:grid-cols-2">
                  {selected.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
