"use client"

import {
  useState,
  useEffect,
  useRef,
  forwardRef,
  useImperativeHandle,
  type PointerEvent,
} from "react"
import { ArrowLeft, ArrowRight, Loader2, CheckCircle2 } from "lucide-react"
import { PhoneSiteShowcase } from "@/components/phone-site-showcase"
import { cn } from "@/lib/utils"

export interface PhoneMockupRef {
  openForm: () => void
}

/**
 * The phone is the site's visual signature.
 * Its screen shows a full-screen example website that morphs from old-fashioned to modern.
 * Tapping the CTA reveals the free-review request form (the one conversion action).
 */
export const PhoneMockup = forwardRef<PhoneMockupRef>(function PhoneMockup(_, ref) {
  const [showForm, setShowForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("Uudet verkkosivut")
  const [error, setError] = useState<string | null>(null)
  const [currentTime, setCurrentTime] = useState<string>("")
  const [isModern, setIsModern] = useState(false)
  useImperativeHandle(ref, () => ({
    openForm: () => setShowForm(true),
  }))

  useEffect(() => {
    const handleOpenForm = (event: Event) => {
      const detail = (event as CustomEvent<{ problem?: unknown; category?: unknown }>).detail
      if (typeof detail?.problem === "string") setDescription(detail.problem)
      setCategory(typeof detail?.category === "string" ? detail.category : "Uudet verkkosivut")
      setShowForm(true)
    }
    window.addEventListener("openConsultationForm", handleOpenForm)
    return () => window.removeEventListener("openConsultationForm", handleOpenForm)
  }, [])

  // Pointer-driven 3D tilt + normalized pointer position for parallax layers
  const tiltRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return
    const el = tiltRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const clamp = (value: number) => Math.max(-1, Math.min(1, value))
    setPointer({ x: clamp((px - 0.5) * 2), y: clamp((py - 0.5) * 2) })
    setTilt({ x: (0.5 - py) * 5.5, y: (px - 0.5) * 7 })
  }
  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return
    setIsHovering(true)
  }
  const handlePointerLeave = () => {
    setIsHovering(false)
    setTilt({ x: 0, y: 0 })
    setPointer({ x: 0, y: 0 })
  }

  useEffect(() => {
    const update = () =>
      setCurrentTime(
        new Date().toLocaleTimeString("fi-FI", { hour: "2-digit", minute: "2-digit" }),
      )
    update()
    const interval = setInterval(update, 15000)
    return () => clearInterval(interval)
  }, [])

  // Start old-fashioned, then morph to the modern look and keep alternating.
  const hasRevealedModern = useRef(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduceMotion(query.matches)
    if (query.matches) setIsModern(true)
  }, [])

  useEffect(() => {
    if (reduceMotion || isHovering || showForm) return
    const delay = isModern ? 5000 : hasRevealedModern.current ? 3200 : 1600
    const timeout = window.setTimeout(() => {
      hasRevealedModern.current = true
      setIsModern((value) => !value)
    }, delay)
    return () => window.clearTimeout(timeout)
  }, [isModern, isHovering, showForm, reduceMotion])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: "Yhteydenotto sivustolta (puhelin)",
      company: "",
      email: formData.get("email") as string,
      category: formData.get("category") as string,
      description: (formData.get("description") as string) || "",
    }

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("Failed to submit")
      setIsSubmitted(true)
    } catch {
      setError("Jokin meni pieleen. Yritä uudelleen tai lähetä sähköpostia suoraan.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleBack = () => {
    setShowForm(false)
    setIsSubmitted(false)
    setDescription("")
    setError(null)
  }

  return (
    <div className="relative w-full max-w-[320px] [perspective:1400px] sm:max-w-[350px]">
      <div className={cn("phone-sway relative [transform-style:preserve-3d]", isHovering && "is-hovering")}>
      <div
        ref={tiltRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className="phone-tilt relative transition-transform duration-200 ease-out [transform-style:preserve-3d] will-change-transform"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovering ? 1.015 : 1})`,
          "--px": pointer.x,
          "--py": pointer.y,
        } as React.CSSProperties}
      >
        <div className="phone-aura" aria-hidden="true" />
        <div className="animate-phone-float relative [transform-style:preserve-3d]">
          {/* iPhone-style frame */}
          <div
            className="relative w-full rounded-[2.2rem] bg-gradient-to-br from-[#6d7076] via-[#24262b] to-[#111216] p-[3px] shadow-[0_22px_32px_-24px_rgba(5,8,18,0.7),inset_0_0_0_1px_rgba(255,255,255,0.28)] transition-[box-shadow] duration-500 ease-out hover:shadow-[0_25px_38px_-26px_rgba(5,8,18,0.78),inset_0_0_0_1px_rgba(255,255,255,0.34)] sm:rounded-[2.5rem] sm:p-[4px]"
            style={{ transform: "translateZ(30px)" }}
          >
            {/* Side controls */}
            <div className="pointer-events-none absolute -left-[3px] top-[86px] flex flex-col gap-3 sm:-left-[4px] sm:top-[100px] sm:gap-4" aria-hidden="true">
              <span className="h-8 w-[3px] rounded-l-full bg-gradient-to-b from-[#aeb1b6] to-[#303238] sm:h-10" />
              <span className="h-12 w-[3px] rounded-l-full bg-gradient-to-b from-[#aeb1b6] to-[#303238] sm:h-14" />
              <span className="h-12 w-[3px] rounded-l-full bg-gradient-to-b from-[#aeb1b6] to-[#303238] sm:h-14" />
            </div>
            <div className="pointer-events-none absolute -right-[3px] top-[130px] h-16 w-[3px] rounded-r-full bg-gradient-to-b from-[#aeb1b6] to-[#303238] sm:-right-[4px] sm:top-[150px] sm:h-20" aria-hidden="true" />

            {/* Screen */}
            <div
              className="relative flex min-h-[600px] flex-col overflow-hidden rounded-[1.7rem] bg-[#0d0e12] sm:min-h-[640px] sm:rounded-[2rem]"
              aria-label="Puhelinmockup"
            >
              {/* Dynamic Island */}
              <div className="pointer-events-none absolute left-1/2 top-2.5 z-40 flex h-[25px] w-[94px] -translate-x-1/2 items-center justify-end rounded-full bg-black px-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] sm:top-3 sm:h-[27px] sm:w-[104px]" aria-hidden="true">
                <span className="size-2 rounded-full bg-[#11151d] shadow-[inset_0_0_3px_1px_rgba(80,100,140,0.5)]" />
              </div>

              {/* Full-screen example website: old-fashioned -> modern */}
              <PhoneSiteShowcase
                modern={isModern}
                onToggle={() => setIsModern((value) => !value)}
                onRequest={() => setShowForm(true)}
              />

              <div className="phone-sheen" aria-hidden="true" />
              <div className="phone-glare" aria-hidden="true">
                <div className="phone-glare-sweep" />
              </div>

              {/* Status bar */}
              <div
                className={cn(
                  "pointer-events-none relative z-20 flex items-center justify-between px-6 pt-2.5 text-[10px] font-medium transition-colors duration-1000 sm:pt-3",
                  isModern ? "text-white/85" : "text-[#33302a]",
                )}
              >
                <span>{currentTime || "9.41"}</span>
                <div className="flex items-center gap-1">
                  <span>5G</span>
                  <div className="flex items-end gap-[2px]">
                    <div className="h-1 w-[3px] rounded-sm bg-current opacity-50" />
                    <div className="h-1.5 w-[3px] rounded-sm bg-current opacity-65" />
                    <div className="h-2 w-[3px] rounded-sm bg-current opacity-80" />
                    <div className="h-2.5 w-[3px] rounded-sm bg-current" />
                  </div>
                </div>
              </div>

              {/* Sliding container for the contact form */}
              <div className="pointer-events-none relative z-20 flex flex-1 flex-col overflow-hidden">
                <div
                  className={cn(
                    "absolute inset-0 flex flex-col bg-card transition-all duration-500 ease-out",
                    showForm
                      ? "pointer-events-auto translate-x-0 opacity-100"
                      : "pointer-events-none translate-x-full opacity-0",
                  )}
                >
                  {isSubmitted ? (
                    <div role="status" className="success-reveal flex flex-1 flex-col items-center justify-center px-6 text-center">
                      <div className="success-check mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                        <CheckCircle2 className="h-7 w-7 text-primary" aria-hidden="true" />
                      </div>
                      <h3 className="mb-2 text-base font-semibold text-foreground">
                        Kiitos yhteydenotosta!
                      </h3>
                      <p className="mb-6 text-[13px] leading-relaxed text-muted-foreground">
                        Palaan asiaan vuorokauden sisällä.
                      </p>
                      <button
                        onClick={handleBack}
                        className="rounded-lg border border-border bg-secondary px-5 py-2.5 text-[13px] font-medium text-foreground transition-colors hover:bg-muted"
                      >
                        Takaisin
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 border-b border-border px-3 pb-2 pt-3">
                        <button
                          onClick={handleBack}
                          aria-label="Takaisin"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-secondary transition-colors hover:bg-muted"
                        >
                          <ArrowLeft className="h-4 w-4 text-foreground" />
                        </button>
                        <h3 className="text-sm font-semibold text-foreground">
                          Ota yhteyttä
                        </h3>
                      </div>

                      <form
                        onSubmit={handleSubmit}
                        className="flex flex-1 flex-col overflow-y-auto px-3 pb-3 pt-2"
                      >
                        <div className="space-y-2">
                          <div className="space-y-1">
                            <label htmlFor="phone-category" className="text-[11px] font-medium text-muted-foreground">Millaiset sivut tarvitset?</label>
                            <select id="phone-category" name="category" value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-[12px] text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"><option>Uudet verkkosivut</option><option>Verkkosivujen uudistus</option><option>Ylläpito ja päivitykset</option><option>Rikki olevan sivuston korjaus</option><option>Muu kysymys</option></select>
                          </div>
                          <div className="space-y-1">
                            <label htmlFor="phone-email" className="text-[11px] font-medium text-muted-foreground">
                              Sähköposti *
                            </label>
                            <input
                              id="phone-email"
                              name="email"
                              type="email"
                              required
                              autoComplete="email"
                              inputMode="email"
                              placeholder="sinun@sahkoposti.fi"
                              className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-[12px] text-foreground placeholder:text-muted-foreground/80 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                          </div>
                          <div className="space-y-1">
                            <label htmlFor="phone-tel" className="text-[11px] font-medium text-muted-foreground">
                              Puhelin (valinnainen)
                            </label>
                            <input
                              id="phone-tel"
                              name="phone"
                              type="tel"
                              autoComplete="tel"
                              inputMode="tel"
                              placeholder="040 123 4567"
                              className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-[12px] text-foreground placeholder:text-muted-foreground/80 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                          </div>
                          <div className="space-y-1">
                            <label htmlFor="phone-desc" className="text-[11px] font-medium text-muted-foreground">
                              Kerro lyhyesti tarpeestasi *
                            </label>
                            <textarea
                              id="phone-desc"
                              name="description"
                              rows={2}
                              value={description}
                              onChange={(event) => setDescription(event.target.value)}
                              placeholder="Kerro lyhyesti, millaiset sivut tarvitset."
                              className="w-full resize-none rounded-lg border border-border bg-background px-3 py-2.5 text-[15px] text-foreground placeholder:text-muted-foreground/80 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                          </div>
                        </div>

                        {error && <p className="mt-2 text-[12px] text-destructive">{error}</p>}

                        <div className="min-h-3 flex-1" />

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2 text-[12px] font-semibold text-primary-foreground transition-transform active:scale-[0.98] disabled:opacity-70"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Lähetetään…
                            </>
                          ) : (
                            <>
                              Lähetä yhteydenotto
                              <ArrowRight className="h-4 w-4" />
                            </>
                          )}
                        </button>
                        <p className="mt-2 text-center text-[10px] text-muted-foreground">
                          Ilmainen eikä sido mihinkään.
                        </p>
                      </form>
                    </>
                  )}
                </div>
              </div>

              {/* Home indicator */}
              <div className="pointer-events-none relative z-20 flex justify-center pb-2.5 pt-1">
                <div
                  className={cn(
                    "h-1 w-24 rounded-full transition-colors duration-1000",
                    isModern ? "bg-white/25" : "bg-[#33302a]/30",
                  )}
                />
              </div>
            </div>
          </div>
          </div>
          <div
            className={cn(
              "phone-chip-depth pointer-events-none absolute -bottom-5 -left-2 z-20 transition-opacity duration-300 sm:-left-4",
              showForm && "opacity-0",
            )}
            aria-hidden="true"
          >
            <div className="phone-chip-float flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[11px] font-medium text-foreground shadow-[0_14px_28px_-16px_rgba(0,0,0,0.9)]">
              <span className="size-1.5 rounded-full bg-accent" />
              Vastaus vuorokauden sisällä
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})
