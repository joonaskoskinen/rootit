"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  LayoutTemplate,
  Menu,
  RefreshCcw,
  Search,
  Sparkles,
  Wrench,
  X,
} from "lucide-react"
import { Logo } from "@/components/logo"
import { MobileCtaBar } from "@/components/mobile-cta-bar"
import { RequestReviewButton, openReviewForm } from "@/components/request-review-button"
import { SERVICES } from "@/lib/site"
import { cn } from "@/lib/utils"

const SERVICE_ICONS: Record<string, typeof LayoutTemplate> = {
  "/nettisivut": LayoutTemplate,
  "/uudistus": RefreshCcw,
  "/seo": Search,
  "/geo": Sparkles,
  "/yllapito": Wrench,
}

const SITE_LINKS = [
  { href: "/hinnat", label: "Hinnat" },
  { href: "/meista", label: "Meistä" },
  { href: "/artikkelit", label: "Artikkelit" },
  { href: "/yhteystiedot", label: "Yhteystiedot" },
]

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative rounded-full px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {label}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-300",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </Link>
  )
}

export function Header() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const progressRef = useRef<HTMLSpanElement>(null)
  const servicesButtonRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<number | null>(null)

  const isServiceActive = SERVICES.some((service) => isActivePath(pathname, service.href))

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setIsScrolled(window.scrollY > 8)
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!servicesOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false)
        servicesButtonRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [servicesOpen])

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current)
    }
  }, [])

  const openServices = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }

  const scheduleCloseServices = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 140)
  }

  return (
    <>
      <header
        className={cn(
          "glass-surface sticky top-3 z-50 mx-auto mt-3 w-[calc(100%-2rem)] max-w-[1280px] rounded-[19px] border transition-shadow duration-300",
          isScrolled && "shadow-xl",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 transition-[padding] duration-300 lg:px-8",
            isScrolled ? "py-2.5" : "py-4",
          )}
        >
          <Link href="/" className="flex shrink-0 items-center" aria-label="Sivusi.com etusivu">
            <Logo id="header-logo" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Päänavigaatio">
            <div
              className="relative"
              onMouseEnter={openServices}
              onMouseLeave={scheduleCloseServices}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setServicesOpen(false)
                }
              }}
            >
              <button
                ref={servicesButtonRef}
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="palvelut-valikko"
                onClick={() => setServicesOpen((open) => !open)}
                className={cn(
                  "group relative flex items-center gap-1 rounded-full px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  servicesOpen || isServiceActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Palvelut
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-3.5 transition-transform duration-300",
                    servicesOpen && "rotate-180",
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-300",
                    servicesOpen || isServiceActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </button>

              <div
                id="palvelut-valikko"
                inert={!servicesOpen}
                className={cn(
                  "glass-popover absolute left-1/2 top-full z-50 mt-2 w-[32rem] origin-top -translate-x-1/2 rounded-2xl border p-2 transition-[opacity,translate,scale] duration-200 ease-out",
                  servicesOpen
                    ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                    : "pointer-events-none -translate-y-1 scale-[0.98] opacity-0",
                )}
              >
                <div className="grid grid-cols-2 gap-1">
                  {SERVICES.map((service) => {
                    const Icon = SERVICE_ICONS[service.href] ?? LayoutTemplate
                    const active = isActivePath(pathname, service.href)
                    return (
                      <Link
                        key={service.href}
                        href={service.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group flex items-start gap-3 rounded-xl p-3 transition-colors",
                          active ? "bg-secondary/70" : "hover:bg-secondary/60",
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-border transition-colors",
                            active
                              ? "bg-primary/15 text-primary"
                              : "bg-secondary text-muted-foreground group-hover:text-primary",
                          )}
                        >
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                            {service.title}
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-3 -translate-x-1 text-primary opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                            />
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                            {service.description}
                          </span>
                        </span>
                      </Link>
                    )
                  })}
                </div>

                <div className="mt-1 border-t border-border px-1 pb-1 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setServicesOpen(false)
                      openReviewForm()
                    }}
                    className="group flex w-full items-center justify-between gap-3 rounded-xl px-2 py-2.5 text-left text-sm text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
                  >
                    <span>Etkö tiedä, mitä tarvitset? Pyydä ilmainen kartoitus.</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            </div>

            {SITE_LINKS.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                active={isActivePath(pathname, link.href)}
              />
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <RequestReviewButton withArrow={false} className="hidden !px-4 !py-2 lg:inline-flex" />
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label="Valikko"
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-secondary lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-5 bottom-0 h-0.5 overflow-hidden rounded-full transition-opacity duration-300",
            isScrolled ? "opacity-80" : "opacity-0",
          )}
        >
          <span
            ref={progressRef}
            className="block h-full origin-left scale-x-0 rounded-full"
            style={{ background: "linear-gradient(90deg, var(--primary), oklch(0.72 0.16 300))" }}
          />
        </span>

        {menuOpen && (
          <div className="animate-in fade-in-0 slide-in-from-top-2 border-t border-border bg-background duration-200 lg:hidden">
            <nav
              className="mx-auto flex max-h-[calc(100vh-8rem)] max-w-6xl flex-col overflow-y-auto px-4 py-4"
              aria-label="Mobiilinavigaatio"
            >
              <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Palvelut
              </p>
              <div className="flex flex-col gap-0.5">
                {SERVICES.map((service) => {
                  const Icon = SERVICE_ICONS[service.href] ?? LayoutTemplate
                  const active = isActivePath(pathname, service.href)
                  return (
                    <Link
                      key={service.href}
                      href={service.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "flex items-start gap-3 rounded-xl px-3 py-3 transition-colors",
                        active ? "bg-secondary" : "hover:bg-secondary/60",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-border",
                          active ? "bg-primary/15 text-primary" : "bg-secondary text-muted-foreground",
                        )}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-foreground">{service.title}</span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                          {service.description}
                        </span>
                      </span>
                    </Link>
                  )
                })}
              </div>

              <div className="my-3 h-px bg-border" aria-hidden="true" />

              <div className="grid grid-cols-2 gap-1">
                {SITE_LINKS.map((link) => {
                  const active = isActivePath(pathname, link.href)
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "rounded-lg px-3 py-3 text-sm transition-colors",
                        active
                          ? "bg-secondary text-foreground"
                          : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                      )}
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  openReviewForm()
                }}
                className="glass-primary mt-3 rounded-lg px-4 py-3 text-center text-sm font-semibold"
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
