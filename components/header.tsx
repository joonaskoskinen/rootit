"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { RequestReviewButton, openReviewForm } from "@/components/request-review-button"
import { cn } from "@/lib/utils"

function Wordmark() {
  return (
    <svg viewBox="0 0 120 32" fill="none" className="h-7 w-auto text-foreground" aria-hidden="true">
      {/* Root/node icon — connected nodes suggesting foundations */}
      <circle cx="10" cy="16" r="4" fill="currentColor" opacity="0.9" />
      <circle cx="22" cy="8" r="3" fill="currentColor" opacity="0.7" />
      <circle cx="22" cy="24" r="3" fill="currentColor" opacity="0.7" />
      <path d="M13 14 L19 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M13 18 L19 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 11 L22 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <text
        x="32"
        y="22"
        fontFamily="var(--font-dm-sans), system-ui"
        fontSize="18"
        fontWeight="600"
        fill="currentColor"
        letterSpacing="-0.02em"
      >
        root<tspan fontWeight="700" fill="url(#logoGradient)">IT</tspan>
      </text>
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="oklch(0.76 0.13 178)" />
          <stop offset="100%" stopColor="oklch(0.72 0.16 300)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

const NAV = [
  { href: "/#palvelut", label: "IT-tuki" },
  { href: "/#verkkosivut", label: "Verkkosivut" },
  { href: "/#hinnoittelu", label: "Hinnoittelu" },
  { href: "/#miten-toimii", label: "Näin toimii" },
  { href: "/#ukk", label: "UKK" },
]

export function Header({ contactHref }: { contactHref?: string } = {}) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const desktop = window.matchMedia("(min-width: 768px)")
    const onBreakpoint = () => {
      if (desktop.matches) setMenuOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    desktop.addEventListener("change", onBreakpoint)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      desktop.removeEventListener("change", onBreakpoint)
    }
  }, [menuOpen])

  const handleMobileCta = () => {
    setMenuOpen(false)
    if (!contactHref) openReviewForm()
  }

  return (
    <>
      <a href="#main" className="skip-link">
        Siirry sisältöön
      </a>
      <header
        className={cn(
          "glass-surface sticky top-3 z-50 mx-auto mt-3 w-[calc(100%-2rem)] max-w-[1280px] rounded-[19px] border transition-[box-shadow,border-color] duration-300",
          isScrolled && "border-white/20 shadow-xl",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between px-4 transition-[padding] duration-300 sm:px-5 lg:px-8",
            isScrolled ? "py-2.5" : "py-3.5",
          )}
        >
          <Link
            href="/"
            className="flex items-center rounded-lg py-1"
            aria-label="Rootit etusivu"
          >
            <Wordmark />
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Päänavigaatio">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link rounded-sm py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {contactHref ? (
              <a
                href={contactHref}
                className="glass-primary hidden min-h-10 items-center rounded-lg px-4 text-sm font-semibold md:inline-flex"
              >
                Pyydä IT-apua
              </a>
            ) : (
              <RequestReviewButton
                withArrow={false}
                className="hidden !min-h-10 !px-4 md:inline-flex"
              />
            )}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Sulje valikko" : "Avaa valikko"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:border-primary/40 hover:text-primary md:hidden"
            >
              {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            id="mobile-menu"
            className="mobile-menu-enter border-t border-border bg-background/95 md:hidden"
          >
            <nav
              className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-5"
              aria-label="Mobiilinavigaatio"
            >
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center rounded-lg px-3 text-base text-foreground transition-colors hover:bg-secondary hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
              {contactHref ? (
                <a
                  href={contactHref}
                  onClick={handleMobileCta}
                  className="glass-primary mt-3 inline-flex min-h-12 items-center justify-center rounded-lg px-4 text-center text-sm font-semibold"
                >
                  Pyydä IT-apua
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleMobileCta}
                  className="glass-primary mt-3 inline-flex min-h-12 items-center justify-center rounded-lg px-4 text-center text-sm font-semibold"
                >
                  Pyydä IT-apua
                </button>
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
