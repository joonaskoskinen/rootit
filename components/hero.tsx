"use client"

import { LiquidOrb } from "@/components/liquid-orb"
import { RequestReviewButton } from "@/components/request-review-button"
import { PhoneMockup } from "@/components/phone-mockup"

export function Hero() {
  return (
    <section id="etusivu" className="rootit-hero relative isolate w-full overflow-hidden text-[#F8FAFC]">
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="order-1 lg:order-1">
          <p data-motion-hero="eyebrow" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-3.5 py-2 text-xs font-semibold tracking-wide text-[#CBD5E1] shadow-sm backdrop-blur-md sm:text-sm">
            <span className="size-1.5 rounded-full bg-indigo-400" aria-hidden="true" />
            rootIT • selkeää IT-apua pienyrityksille
          </p>
          <h1 data-motion-hero="title" className="mt-6 max-w-3xl text-balance text-[2.75rem] font-semibold leading-[1.03] tracking-[-0.055em] text-[#F8FAFC] sm:text-6xl lg:text-[4.65rem]">
            IT-apua ilman <span className="focus-word">turhaa hintalappua.</span>
          </h1>
          <p data-motion-hero="description" className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Autan pienyrityksiä Microsoft 365:n, sähköpostin ja arjen tietokoneongelmien kanssa – nopeasti ja selkeällä hinnoittelulla.
          </p>
          <div data-motion-hero="cta" className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <RequestReviewButton label="Pyydä IT-apua →" withArrow={false} className="w-full !rounded-full !bg-indigo-500 px-6 py-3.5 !text-white shadow-[0_12px_32px_rgba(99,102,241,0.34)] transition-all hover:!bg-indigo-400 hover:shadow-[0_16px_36px_rgba(99,102,241,0.4)] sm:w-auto" />
            <a href="#palvelut" className="text-sm font-semibold text-[#CBD5E1] underline-offset-4 transition-colors hover:text-white hover:underline">Tutustu palveluihin</a>
          </div>
          <p className="mt-4 text-xs text-[#94A3B8] sm:text-sm">Ei turhaa sopimuspakkoa. Tiedät aina, mistä maksat.</p>
        </div>
        <div
          id="consultation-mockup"
          data-motion-hero="visual"
          data-gsap-parallax
          className="relative order-2 flex min-h-[380px] items-center justify-center pt-2 lg:order-2 lg:min-h-[520px] lg:justify-end lg:pt-0"
        >
          <div className="pointer-events-none absolute inset-0 -right-10 -top-6 opacity-90" aria-hidden="true">
            <LiquidOrb />
          </div>
          <div className="relative z-10 w-full max-w-[min(290px,calc(100vw-2rem))] sm:max-w-[300px] lg:max-w-[330px]">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  )
}

export const HEADLINE_LINE_1 = ["IT-apua", "ilman turhaa"]
export const HEADLINE_LINE_2 = ["hintalappua.", ""]
export default Hero
