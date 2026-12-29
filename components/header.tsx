"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { ArrowRight, Menu, X } from "lucide-react"
import { RequestReviewButton, openReviewForm } from "@/components/request-review-button"
import { cn } from "@/lib/utils"

const NAV = [
  { id: "palvelut", href: "/#palvelut", label: "Palvelut" },
  { id: "hinnoittelu", href: "/#hinnoittelu", label: "Hinnat" },
  { id: "miten-toimii", href: "/#miten-toimii", label: "Näin toimii" },
  { id: "ukk", href: "/#ukk", label: "UKK" },
  { id: "artikkelit", href: "/artikkelit", label: "Artikkelit" },
]

const SECTION_IDS = ["palvelut", "hinnoittelu", "miten-toimii", "ukk"]

export function Header({ contactHref }: { contactHref?: string } = {}) {
  const pathname = usePathname()
  const isHome = pathname === "/"

  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [section, setSection] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const progressRef = useRef<HTMLDivElement>(null)
  const lastScrollY = useRef(0)
  const navRef = useRef<HTMLElement>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false })

  const active = isHome ? section : pathname.startsWith("/artikkelit") ? "artikkelit" : null

  useEffect(() => {
    let frame = 0
    let idleTimer: ReturnType<typeof setTimeout> | undefined

    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`

      setScrolled(y > 24)

      const delta = y - lastScrollY.current
      lastScrollY.current = y

      if (y < 120) {
        setHidden(false)
      } else if (delta > 6) {
        setHidden(true)
        clearTimeout(idleTimer)
        idleTimer = setTimeout(() => setHidden(false), 280)
      } else if (delta < -6) {
        clearTimeout(idleTimer)
        setHidden(false)
      }

      if (isHome) {
        let current: string | null = null
        for (const id of SECTION_IDS) {
          const element = document.getElementById(id)
          if (element && element.getBoundingClientRect().top <= 150) current = id
        }
        setSection(current)
      }
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      clearTimeout(idleTimer)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [isHome])

  useEffect(() => {
    const measure = () => {
      const nav = navRef.current
      const link = active ? linkRefs.current[active] : null
      if (!nav || !link) {
        setIndicator((prev) => (prev.ready ? { ...prev, ready: false } : prev))
        return
      }
      const navRect = nav.getBoundingClientRect()
      const linkRect = link.getBoundingClientRect()
      const next = { left: linkRect.left - navRect.left, width: linkRect.width, ready: true }
      setIndicator((prev) =>
        prev.left === next.left && prev.width === next.width && prev.ready ? prev : next,
      )
    }

    measure()
    window.addEventListener("resize", measure)
    document.fonts?.ready.then(measure).catch(() => {})
    return () => window.removeEventListener("resize", measure)
  }, [active, pathname])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const getFocusable = () =>
      Array.from(
        document.querySelectorAll<HTMLElement>(
          "header a, header button, #mobile-menu a, #mobile-menu button",
        ),
      ).filter((element) => element.offsetParent !== null)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
        return
      }
      if (event.key !== "Tab") return
      const items = getFocusable()
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const firstLink = document.querySelector<HTMLElement>("#mobile-menu a")
    firstLink?.focus()
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <a href="#sisalto" className="skip-link">
        Siirry sisältöön
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-300 ease-out sm:px-5 sm:pt-4",
          hidden && !menuOpen ? "-translate-y-[calc(100%+0.75rem)]" : "translate-y-0",
        )}
      >
        <div
          className={cn(
            "liquid-glass relative mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full pl-5 pr-2 transition-[box-shadow,background-color] duration-300 ease-out sm:h-16 sm:gap-4 sm:pl-6 sm:pr-3",
            (scrolled || menuOpen) && "liquid-glass-raised",
          )}
        >
          <Link href="/" className="flex shrink-0 items-center" aria-label="Sivusi.com etusivu">
            <Image
              src="/sivusi-logo.png"
              alt="Sivusi.com"
              width={1181}
              height={284}
              priority
              className="h-7 w-auto sm:h-8"
            />
          </Link>

          <nav ref={navRef} className="relative hidden items-center gap-1 md:flex" aria-label="Päänavigaatio">
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute top-1/2 left-0 -z-10 h-9 rounded-full border border-foreground/10 bg-foreground/[0.09] shadow-[inset_0_1px_0_rgba(242,239,232,0.16)] transition-[transform,width,opacity] duration-300 ease-out",
                indicator.ready ? "opacity-100" : "opacity-0",
              )}
              style={{
                width: `${indicator.width}px`,
                transform: `translate(${indicator.left}px, -50%)`,
              }}
            />
            {NAV.map((item) => {
              const isActive = active === item.id
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  ref={(node) => {
                    linkRefs.current[item.id] = node
                  }}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm transition-colors duration-200",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              {contactHref ? (
                <a href={contactHref} className="btn btn-primary btn-sm">
                  Pyydä tarjous
                </a>
              ) : (
                <RequestReviewButton label="Pyydä tarjous" withArrow={false} className="btn btn-primary btn-sm" />
              )}
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? "Sulje valikko" : "Avaa valikko"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex size-10 items-center justify-center rounded-full border border-foreground/10 bg-foreground/[0.05] text-foreground transition-colors hover:bg-foreground/[0.12] md:hidden"
            >
              {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>

          <div
            className="pointer-events-none absolute inset-x-10 bottom-1 h-[2px] overflow-hidden rounded-full"
            aria-hidden="true"
          >
            <div
              ref={progressRef}
              className={cn(
                "h-full origin-left rounded-full bg-accent transition-opacity duration-300",
                scrolled ? "opacity-100" : "opacity-0",
              )}
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Valikko"
          className="fixed inset-0 z-40 flex flex-col bg-background/95 pt-20 backdrop-blur-2xl md:hidden"
        >
          <nav className="flex flex-1 flex-col justify-center overflow-y-auto px-6 pb-10" aria-label="Mobiilinavigaatio">
            {NAV.map((item, index) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="menu-link border-b border-border py-4 font-serif text-4xl text-foreground"
                style={{ animationDelay: `${80 + index * 55}ms` }}
              >
                {item.label}
              </Link>
            ))}
            <div
              className="menu-link mt-8 flex flex-col gap-4"
              style={{ animationDelay: `${80 + NAV.length * 55}ms` }}
            >
              {contactHref ? (
                <a href={contactHref} onClick={() => setMenuOpen(false)} className="btn btn-primary w-full">
                  Pyydä tarjous
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    openReviewForm()
                  }}
                  className="btn btn-primary w-full"
                >
                  Pyydä tarjous
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              )}
              <a href="mailto:joonas@sivusi.com" className="text-center text-sm text-muted-foreground">
                joonas@sivusi.com
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
