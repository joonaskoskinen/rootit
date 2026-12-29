"use client"

import Link from "next/link"
import { RequestReviewButton } from "@/components/request-review-button"
import { PhoneMockup } from "@/components/phone-mockup"

const HIGHLIGHTS = [
  { title: "Uudet verkkosivut", text: "Selkeä rakenne ja tekstit, jotka kertovat mitä tarjoat." },
  { title: "Uudistus", text: "Vanha sivusto nykyaikaiseksi ilmeen ja rakenteen osalta." },
  { title: "Mobiili edellä", text: "Nopea ja sujuva käyttää puhelimessa." },
]

export function Hero() {
  return (
    <section className="relative isolate w-full min-w-0 overflow-x-hidden">
      <video
        className="pointer-events-none absolute inset-0 z-0 size-full object-cover opacity-[0.05] [mask-image:linear-gradient(to_bottom,black_0%,black_62%,transparent_100%)] motion-reduce:hidden"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/hero-background.mp4" type="video/mp4" />
      </video>
      <div className="hero-background pointer-events-none absolute inset-0 z-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid w-full min-w-0 max-w-6xl items-center gap-14 px-5 pb-20 pt-28 sm:pt-32 md:grid-cols-[minmax(0,1fr)_280px] md:gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12 lg:px-8 lg:pb-32 lg:pt-36">
        <div className="hero-intro order-1">
          <p className="eyebrow">Sivusi.com — verkkosivut &amp; uudistus</p>
          <h1 className="mt-7 max-w-3xl text-balance text-[2.85rem] leading-[0.98] text-foreground sm:text-7xl lg:text-[5.1rem]">
            Verkkosivut <span className="headline-italic headline-reveal">uuteen</span> uskoon.
          </h1>
          <p className="mt-7 max-w-xl text-pretty text-[1.05rem] leading-relaxed text-muted-foreground sm:text-lg">
            Käsin suunnitellut verkkosivut yrityksille, jotka haluavat erottua. Nopeat, mobiiliystävälliset sivut, jotka herättävät kiinnostusta ja luottamusta.
          </p>
          <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <RequestReviewButton label="Pyydä tarjous" className="w-full sm:w-auto" />
            <Link href="#palvelut" className="btn btn-outline w-full sm:w-auto">
              Tutustu palveluihin
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Yhteydenotto ei sido sinua tilaamaan. Palaamme asiaan vuorokauden sisällä.</p>

          <dl className="mt-12 grid max-w-xl gap-x-8 gap-y-5 border-t border-border pt-7 sm:grid-cols-3">
            {HIGHLIGHTS.map((item) => (
              <div key={item.title}>
                <dt className="text-sm font-medium text-foreground">{item.title}</dt>
                <dd className="mt-1 text-[0.8rem] leading-relaxed text-muted-foreground">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div id="consultation-mockup" className="order-2 flex justify-center md:justify-end">
          <div className="w-full max-w-[min(290px,calc(100vw-2rem))] sm:max-w-[300px] lg:max-w-[340px]">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  )
}

export const HEADLINE_LINE_1 = ["Verkkosivut", ""]
export const HEADLINE_LINE_2 = ["uuteen uskoon.", ""]
export default Hero
