"use client"

import { ArrowRight, Menu } from "lucide-react"
import { cn } from "@/lib/utils"

interface PhoneSiteShowcaseProps {
  modern: boolean
  onToggle: () => void
  onRequest: () => void
}

const MODERN_SERVICES = [
  { title: "Uudet verkkosivut", meta: "299 € alkaen" },
  { title: "Ylläpito ja päivitykset", meta: "29 € / kk alkaen" },
]

/**
 * Full-screen example website inside the phone mockup.
 * It cross-fades softly between a dated 2000s-era site and the modern look we deliver.
 */
export function PhoneSiteShowcase({ modern, onToggle, onRequest }: PhoneSiteShowcaseProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 overflow-hidden transition-colors duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
        modern ? "bg-[#0d0e12]" : "bg-[#e2dfd3]",
      )}
    >
      {/* Old-fashioned version */}
      <div
        aria-hidden="true"
        style={{ fontFamily: '"Times New Roman", Times, serif' }}
        className={cn(
          "absolute inset-0 flex flex-col transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
          modern ? "pointer-events-none scale-[0.97] opacity-0 blur-[3px]" : "opacity-100",
        )}
      >
        <div className="mt-9 bg-[#1d2f7a] px-3 py-1 text-center text-[8px] tracking-wide text-white">
          ESIMERKKIYRITYS OY · KOTISIVUT
        </div>
        <div className="px-3 pb-3 pt-4 text-center">
          <p className="text-[21px] font-bold leading-none text-[#000080]">Esimerkkiyritys Oy</p>
          <p className="mt-1.5 text-[10px] italic text-[#3b3a35]">Palveluja vuodesta 1998</p>
          <p className="mt-3 text-[10px] leading-relaxed text-[#1d2f7a]">
            <span className="underline">Etusivu</span> | <span className="underline">Tuotteet</span> |{" "}
            <span className="underline">Palvelut</span> | <span className="underline">Yhteystiedot</span>
          </p>
        </div>
        <div className="mx-3 border-t border-white border-b border-b-[#8f8b7e]" />
        <div className="mx-3 mt-3 flex-1 border border-[#96927f] bg-[#f4f2e8] p-3 shadow-[2px_2px_0_#b9b5a6]">
          <p className="text-center text-[15px] font-bold text-black">Tervetuloa kotisivuillemme!</p>
          <p className="mt-2 text-[10.5px] leading-[1.55] text-[#1c1b18]">
            Tarjoamme laadukkaita tuotteita ja palveluja yrityksille ja yksityisille. Sivustomme on päivitetty
            viimeksi 14.3.2004.
          </p>
          <p className="mt-3 bg-[#fff6a8] px-2 py-1 text-[10px] font-bold text-[#7a1f00]">
            Uutta: Tutustu kesätarjouksiin!
          </p>
          <ul className="mt-3 space-y-1 text-[11px] text-[#0000cc]">
            <li>
              <span className="underline">» Tuotteet ja hinnasto</span>
            </li>
            <li>
              <span className="underline">» Palvelumme</span>
            </li>
            <li>
              <span className="underline">» Ota yhteyttä sähköpostilla</span>
            </li>
          </ul>
          <div className="mt-3 flex justify-center">
            <span className="border-2 border-t-white border-l-white border-b-[#5a5648] border-r-[#5a5648] bg-[#d4d0c8] px-3 py-1 text-[11px] text-black">
              Ota yhteyttä »
            </span>
          </div>
        </div>
        <div className="px-3 pb-6 pt-3 text-center text-[8.5px] leading-relaxed text-[#3b3a35]">
          <p>Sivut päivitetty 14.3.2004 · © 2004 Esimerkkiyritys Oy</p>
          <p className="mt-1 inline-flex items-center gap-1">
            Olet kävijä nro
            <span className="inline-flex gap-[1px] bg-black px-[3px] py-[1px] font-mono text-[9px] font-bold tracking-wider text-[#5cff5c]">
              001337
            </span>
          </p>
        </div>
      </div>

      {/* Tap anywhere to flip between the two looks */}
      <button
        type="button"
        onClick={onToggle}
        aria-label={
          modern
            ? "Esimerkkisivusto: moderni ilme. Vaihda vanhanaikaiseen ilmeeseen."
            : "Esimerkkisivusto: vanhanaikainen ilme. Vaihda moderniin ilmeeseen."
        }
        className="absolute inset-0 z-10 cursor-pointer"
      />

      {/* Modern version */}
      <div
        aria-hidden={!modern}
        className={cn(
          "pointer-events-none absolute inset-0 z-20 flex flex-col overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
          modern ? "opacity-100" : "translate-y-2 scale-[0.98] opacity-0 blur-[3px]",
        )}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_55%_at_85%_0%,rgba(106,92,255,0.28),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="relative flex flex-1 flex-col px-5 pb-7 pt-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="flex size-6 items-center justify-center rounded-md bg-accent text-[11px] font-bold text-accent-foreground"
                aria-hidden="true"
              >
                E
              </span>
              <span className="text-[11px] font-semibold tracking-tight text-foreground">Esimerkkiyritys</span>
            </div>
            <span
              className="flex size-7 items-center justify-center rounded-full border border-border bg-card text-foreground"
              aria-hidden="true"
            >
              <Menu className="size-3.5" />
            </span>
          </div>

          <p className="mt-7 text-[8px] font-semibold uppercase tracking-[0.22em] text-accent">
            Yrityksen verkkosivut
          </p>
          <p className="mt-2.5 text-balance font-serif text-[27px] leading-[1.02] text-foreground">
            Palvelut, jotka tuovat <span className="italic text-accent">yhteydenottoja.</span>
          </p>
          <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
            Selkeä sivusto kertoo, mitä teet, ja ohjaa kävijän yhteydenottoon.
          </p>

          <button
            type="button"
            onClick={onRequest}
            tabIndex={modern ? 0 : -1}
            className={cn(
              "mt-4 inline-flex items-center gap-1.5 self-start rounded-full bg-accent px-3.5 py-2 text-[11px] font-semibold text-accent-foreground transition-transform active:scale-95",
              modern ? "pointer-events-auto" : "pointer-events-none",
            )}
          >
            Pyydä tarjous
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </button>

          <div className="mt-auto space-y-2 pt-6">
            {MODERN_SERVICES.map((service) => (
              <div
                key={service.title}
                className="flex items-center justify-between rounded-xl border border-border bg-card px-3 py-2.5"
              >
                <div>
                  <p className="text-[11px] font-medium text-foreground">{service.title}</p>
                  <p className="mt-0.5 text-[9px] text-muted-foreground">{service.meta}</p>
                </div>
                <ArrowRight className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
              </div>
            ))}
          </div>
          <p className="mt-4 text-[9px] text-muted-foreground">© 2026 Esimerkkiyritys Oy</p>
        </div>
      </div>
    </div>
  )
}
