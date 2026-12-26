"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { MobileCtaBar } from "@/components/mobile-cta-bar"
import { RequestReviewButton, openReviewForm } from "@/components/request-review-button"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/nettisivut", label: "Nettisivut" },
  { href: "/uudistus", label: "Uudistus" },
  { href: "/seo", label: "Hakukoneoptimointi" },
  { href: "/geo", label: "Tekoälyhaut" },
  { href: "/yllapito", label: "Ylläpito" },
  { href: "/hinnat", label: "Hinnat" },
]

const MOBILE_EXTRA = [
  { href: "/meista", label: "Meistä" },
  { href: "/yhteystiedot", label: "Yhteystiedot" },
  { href: "/artikkelit", label: "Artikkelit" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          "glass-surface sticky top-3 z-50 mx-auto mt-3 w-[calc(100%-2rem)] max-w-[1280px] rounded-[19px] border transition-colors duration-300",
          isScrolled && "shadow-xl",
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Sivusi.com etusivu">
            <Logo id="header-logo" />
          </Link>

          <nav className="hidden items-center gap-5 lg:flex xl:gap-6" aria-label="Päänavigaatio">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <RequestReviewButton withArrow={false} className="hidden !px-4 !py-2 lg:inline-flex" />
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label="Valikko"
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-border bg-background lg:hidden">
            <nav
              className="mx-auto flex max-h-[calc(100vh-8rem)] max-w-6xl flex-col gap-1 overflow-y-auto px-5 py-4"
              aria-label="Mobiilinavigaatio"
            >
              {[...NAV, ...MOBILE_EXTRA].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-base text-foreground transition-colors hover:bg-secondary"
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  openReviewForm()
                }}
                className="mt-2 rounded-lg bg-accent px-4 py-3 text-center text-sm font-semibold text-accent-foreground"
              >
                Ilmainen kartoitus
              </button>
            </nav>
          </div>
        )}
      </header>
      {!menuOpen && <MobileCtaBar />}
    </>
  )
}
