"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUp } from "lucide-react"

const CONTACT_EMAIL = "joonas@sivusi.com"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background" role="contentinfo">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Image
              src="/sivusi-logo.png"
              alt="Sivusi.com"
              width={1181}
              height={284}
              className="h-8 w-auto"
            />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Verkkosivut ja verkkosivujen uudistus pienyrityksille, yrittäjille ja yhdistyksille.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">Palvelemme koko Suomessa etänä.</p>
          </div>

          <div className="flex gap-14">
            <div className="flex flex-col gap-3 text-sm">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Sivusto</span>
              <Link href="/#palvelut" className="text-foreground/80 transition-colors hover:text-foreground">
                Palvelut
              </Link>
              <Link href="/#hinnoittelu" className="text-foreground/80 transition-colors hover:text-foreground">
                Hinnoittelu
              </Link>
              <Link href="/artikkelit" className="text-foreground/80 transition-colors hover:text-foreground">
                Artikkelit
              </Link>
            </div>

            <div className="flex flex-col gap-3 text-sm">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Yhteys</span>
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground/80 transition-colors hover:text-foreground">
                {CONTACT_EMAIL}
              </a>
              <a href="https://sivusi.com" className="text-foreground/80 transition-colors hover:text-foreground">
                sivusi.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Sivusi.com</p>
          <div className="flex items-center gap-6">
            <Link href="/tietosuoja" className="transition-colors hover:text-foreground">
              Tietosuojaseloste
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              Takaisin ylös
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
