"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"
import { RequestReviewButton } from "@/components/request-review-button"

const EMAIL = "joonas@sivusi.com"

export function FinalCta() {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="yhteys" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32 lg:px-8">
        <p className="eyebrow">05 — Yhteystiedot</p>
        <div className="mt-8 flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h2 className="max-w-3xl text-balance text-5xl leading-[0.96] text-foreground sm:text-6xl lg:text-7xl">
            Tarvitsetko <span className="headline-italic">uudet sivut?</span>
          </h2>
          <div className="max-w-md">
            <p className="text-base leading-relaxed text-muted-foreground">
              Kerro, millaiset verkkosivut tarvitset – tai mitä nykyisissä haluaisit uudistaa. Yhteydenotto ei sido sinua tilaamaan palvelua.
            </p>
            <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <RequestReviewButton label="Pyydä tarjous" className="w-full sm:w-auto" />
              <div className="flex items-center gap-1 sm:ml-2">
                <a href={`mailto:${EMAIL}`} className="link-quiet rounded-md px-3 py-2 text-sm">
                  {EMAIL}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Kopioi sähköpostiosoite"
                  className="inline-flex size-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:text-foreground"
                >
                  {copied ? <Check className="size-4 text-accent" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                </button>
              </div>
            </div>
            <p aria-live="polite" className="mt-3 text-xs text-muted-foreground">
              {copied ? "Sähköpostiosoite kopioitu leikepöydälle." : "Vastaan yleensä vuorokauden sisällä."}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
