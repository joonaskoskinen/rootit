"use client"

import {
  useState,
  useEffect,
  useRef,
  forwardRef,
  useImperativeHandle,
  type PointerEvent,
} from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Loader2, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { KARTOITUS_EVENT } from "@/components/kartoitus-button"

export interface PhoneMockupRef {
  openForm: () => void
}

type FormFields = {
  name: string
  company: string
  email: string
  phone: string
  website: string
  message: string
}

const EMPTY_FORM: FormFields = {
  name: "",
  company: "",
  email: "",
  phone: "",
  website: "",
  message: "",
}

const INPUT_CLASS =
  "w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-[12px] text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
const LABEL_CLASS = "text-[11px] font-medium text-muted-foreground"

/**
 * The phone is the site's visual signature.
 * Default face = a clean mobile website (what we deliver).
 * Tapping the CTA opens the free kartoitus request form (the one conversion action).
 */
export const PhoneMockup = forwardRef<PhoneMockupRef>(function PhoneMockup(_, ref) {
  const [showForm, setShowForm] = useState(false)
  const [step, setStep] = useState<1 | 2>(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [form, setForm] = useState<FormFields>(EMPTY_FORM)
  const [startedAt, setStartedAt] = useState<number>(() => Date.now())
  const [error, setError] = useState<string | null>(null)
  const [currentTime, setCurrentTime] = useState<string>("")
  const formRef = useRef<HTMLFormElement>(null)

  const openForm = () => {
    setStartedAt(Date.now())
    setShowForm(true)
    setIsHovering(false)
    setTilt({ x: 0, y: 0 })
  }

  useImperativeHandle(ref, () => ({
    openForm,
  }))

  useEffect(() => {
    const handleOpenForm = (event: Event) => {
      const detail = (event as CustomEvent<{ problem?: unknown }>).detail
      if (typeof detail?.problem === "string" && detail.problem.trim()) {
        setForm((prev) => (prev.message ? prev : { ...prev, message: detail.problem as string }))
      }
      openForm()
    }
    window.addEventListener(KARTOITUS_EVENT, handleOpenForm)
    return () => window.removeEventListener(KARTOITUS_EVENT, handleOpenForm)
  }, [])

  // A CTA on another page links to /#kartoitus, which lands here with the form closed.
  useEffect(() => {
    if (window.location.hash === "#kartoitus") {
      setStartedAt(Date.now())
      setShowForm(true)
    }
  }, [])

  // Subtle pointer tilt
  const tiltRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  // The tilt only applies to the decorative default face. Once the form is open
  // the phone stays still so buttons never move under the pointer while clicking.
  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || showForm) return
    const el = tiltRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({ x: (0.5 - py) * 3, y: (px - 0.5) * 4 })
  }
  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || showForm) return
    setIsHovering(true)
  }
  const handlePointerLeave = () => {
    setIsHovering(false)
    setTilt({ x: 0, y: 0 })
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

  const updateField = (key: keyof FormFields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
  }

  const handleBack = () => {
    setShowForm(false)
    setStep(1)
    setIsSubmitted(false)
    setForm(EMPTY_FORM)
    setError(null)
  }

  const handleBackButton = () => {
    if (step === 2) {
      setError(null)
      setStep(1)
      return
    }
    handleBack()
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)

    if (step === 1) {
      // Name and email are only `required` during step 1, so reportValidity covers this step.
      if (formRef.current && !formRef.current.reportValidity()) return
      setStep(2)
      return
    }

    if (formRef.current && !formRef.current.reportValidity()) return

    const honeypot = new FormData(e.currentTarget).get("honeypot")

    setIsSubmitting(true)
    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, honeypot: typeof honeypot === "string" ? honeypot : "", startedAt }),
      })
      if (!response.ok) throw new Error("Failed to submit")
      setIsSubmitted(true)
    } catch {
      setError(
        "Lähetys ei onnistunut. Yritä uudelleen tai lähetä sähköpostia info@sivusi.com.",
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="relative w-full max-w-[320px] [perspective:1400px] sm:max-w-[350px]">
      <div
        ref={tiltRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className="phone-tilt relative transition-transform duration-200 ease-out [transform-style:preserve-3d] will-change-transform"
        style={{
          transform: showForm
            ? "none"
            : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovering ? 1.005 : 1})`,
        }}
      >
        <div className="animate-phone-float">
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
              className="relative flex min-h-[600px] flex-col overflow-hidden rounded-[1.7rem] bg-gradient-to-b from-[#12151e] to-[#0b0d13] text-white sm:min-h-[640px] sm:rounded-[2rem]"
              aria-label="Sivusi.com-puhelinmalli"
            >
              {/* Dynamic Island */}
              <div className="absolute left-1/2 top-2.5 z-20 flex h-[25px] w-[94px] -translate-x-1/2 items-center justify-end rounded-full bg-black px-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] sm:top-3 sm:h-[27px] sm:w-[104px]">
                <span className="size-2 rounded-full bg-[#11151d] shadow-[inset_0_0_3px_1px_rgba(80,100,140,0.5)]" />
              </div>
              <video className="pointer-events-none absolute inset-0 size-full object-cover opacity-[0.16]" autoPlay muted loop playsInline aria-hidden="true">
                <source src="/phone-mockup-video.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-[#0b0d13]/70" aria-hidden="true" />
              <div className="relative z-10 flex min-h-[600px] flex-1 flex-col sm:min-h-[640px]">
                {/* Status bar */}
                <div className="flex items-center justify-between px-6 pt-2.5 text-[10px] font-medium text-white/60 sm:pt-3">
                  <span>{currentTime || "9.41"}</span>
                  <div className="flex items-center gap-1">
                    <span>5G</span>
                    <div className="flex items-end gap-[2px]">
                      <div className="h-1 w-[3px] rounded-sm bg-white/40" />
                      <div className="h-1.5 w-[3px] rounded-sm bg-white/50" />
                      <div className="h-2 w-[3px] rounded-sm bg-white/60" />
                      <div className="h-2.5 w-[3px] rounded-sm bg-white/80" />
                    </div>
                  </div>
                </div>

                {/* Sliding container */}
                <div className="relative flex flex-1 flex-col overflow-hidden px-5">
                  <div className="flex flex-1 flex-col justify-center px-1 pt-4">
                    <div className="phone-content-reveal mb-3 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                      Sivusi.com
                    </div>
                    <div className="phone-card-breathe rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-lg">
                      <div className="flex items-center justify-between text-[8px] text-white/60">
                        <span className="font-semibold">Sivusi.com</span>
                        <span className="text-primary">Kartoitus</span>
                      </div>
                      <div className="mt-3 rounded-xl bg-primary/15 p-3">
                        <p className="phone-content-reveal phone-content-reveal-delay text-[15px] font-semibold leading-tight">
                          Hei! Katsotaan, miten yrityksesi löytyy.
                        </p>
                        <div className="phone-line-shimmer mt-3 h-1.5 w-2/3 rounded-full bg-white/20" />
                        <div className="phone-line-shimmer phone-line-shimmer-delay mt-2 h-1.5 w-1/2 rounded-full bg-white/10" />
                      </div>
                    </div>
                  </div>

                  {/* Free kartoitus request form */}
                  <div
                    className={cn(
                      "absolute inset-0 flex flex-col bg-card transition-all duration-500 ease-out",
                      showForm ? "translate-x-0 opacity-100" : "translate-x-full opacity-0",
                    )}
                  >
                    {isSubmitted ? (
                      <div role="status" className="success-reveal flex flex-1 flex-col items-center justify-center px-6 text-center">
                        <div className="success-check mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                          <CheckCircle2 className="h-7 w-7 text-primary" aria-hidden="true" />
                        </div>
                        <h3 className="mb-2 text-base font-semibold text-foreground">
                          Kiitos! Kartoituspyyntösi on lähetetty.
                        </h3>
                        <p className="mb-6 text-[13px] leading-relaxed text-muted-foreground">
                          Otan sinuun yhteyttä mahdollisimman pian. Kartoitus on ilmainen 0 € eikä sido sinua mihinkään.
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
                            onClick={handleBackButton}
                            aria-label={step === 2 ? "Edellinen vaihe" : "Takaisin"}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-secondary transition-colors hover:bg-muted"
                          >
                            <ArrowLeft className="h-4 w-4 text-foreground" />
                          </button>
                          <h3 className="flex-1 text-sm font-semibold text-foreground">
                            Ilmainen kartoitus
                          </h3>
                          <span className="pr-1 text-[10px] font-medium tabular-nums text-muted-foreground">
                            {step}/2
                          </span>
                        </div>

                        <form
                          ref={formRef}
                          onSubmit={handleSubmit}
                          className="flex flex-1 flex-col overflow-y-auto px-3 pb-3 pt-2"
                        >
                          {step === 1 ? (
                            <div className="space-y-2">
                              <div className="space-y-1">
                                <label htmlFor="kartoitus-name" className={LABEL_CLASS}>
                                  Nimi *
                                </label>
                                <input
                                  id="kartoitus-name"
                                  name="name"
                                  type="text"
                                  required={step === 1}
                                  autoComplete="name"
                                  maxLength={120}
                                  value={form.name}
                                  onChange={updateField("name")}
                                  placeholder="Etunimi Sukunimi"
                                  className={INPUT_CLASS}
                                />
                              </div>
                              <div className="space-y-1">
                                <label htmlFor="kartoitus-company" className={LABEL_CLASS}>
                                  Yritys
                                </label>
                                <input
                                  id="kartoitus-company"
                                  name="company"
                                  type="text"
                                  autoComplete="organization"
                                  maxLength={120}
                                  value={form.company}
                                  onChange={updateField("company")}
                                  placeholder="Yrityksen nimi"
                                  className={INPUT_CLASS}
                                />
                              </div>
                              <div className="space-y-1">
                                <label htmlFor="kartoitus-email" className={LABEL_CLASS}>
                                  Sähköposti *
                                </label>
                                <input
                                  id="kartoitus-email"
                                  name="email"
                                  type="email"
                                  required={step === 1}
                                  autoComplete="email"
                                  inputMode="email"
                                  maxLength={254}
                                  value={form.email}
                                  onChange={updateField("email")}
                                  placeholder="sinun@sahkoposti.fi"
                                  className={INPUT_CLASS}
                                />
                              </div>
                              <div className="space-y-1">
                                <label htmlFor="kartoitus-phone" className={LABEL_CLASS}>
                                  Puhelin (valinnainen)
                                </label>
                                <input
                                  id="kartoitus-phone"
                                  name="phone"
                                  type="tel"
                                  autoComplete="tel"
                                  inputMode="tel"
                                  maxLength={40}
                                  value={form.phone}
                                  onChange={updateField("phone")}
                                  placeholder="040 123 4567"
                                  className={INPUT_CLASS}
                                />
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <div className="space-y-1">
                                <label htmlFor="kartoitus-website" className={LABEL_CLASS}>
                                  Nykyisen sivuston osoite (valinnainen)
                                </label>
                                <input
                                  id="kartoitus-website"
                                  name="website"
                                  type="text"
                                  autoComplete="url"
                                  inputMode="url"
                                  maxLength={300}
                                  value={form.website}
                                  onChange={updateField("website")}
                                  placeholder="https://yritys.fi"
                                  className={INPUT_CLASS}
                                />
                              </div>
                              <div className="space-y-1">
                                <label htmlFor="kartoitus-message" className={LABEL_CLASS}>
                                  Viesti *
                                </label>
                                <textarea
                                  id="kartoitus-message"
                                  name="message"
                                  rows={3}
                                  required={step === 2}
                                  maxLength={5000}
                                  value={form.message}
                                  onChange={updateField("message")}
                                  placeholder="Kerro lyhyesti, millaista sivustoa tarvitset tai mitä haluaisit parantaa."
                                  className={cn(INPUT_CLASS, "resize-none leading-relaxed")}
                                />
                              </div>
                              <div
                                className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
                                aria-hidden="true"
                              >
                                <label htmlFor="kartoitus-honeypot">Älä täytä tätä kenttää</label>
                                <input
                                  id="kartoitus-honeypot"
                                  name="honeypot"
                                  type="text"
                                  tabIndex={-1}
                                  autoComplete="off"
                                />
                              </div>
                            </div>
                          )}

                          {error && (
                            <p role="alert" className="mt-2 text-[12px] leading-relaxed text-destructive">
                              {error}{" "}
                              <a href="mailto:info@sivusi.com" className="underline">
                                info@sivusi.com
                              </a>
                            </p>
                          )}

                          <div className="min-h-3 flex-1" />

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2 text-[12px] font-semibold text-primary-foreground transition-transform active:scale-[0.98] disabled:opacity-70"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                                Lähetetään…
                              </>
                            ) : step === 1 ? (
                              <>
                                Jatka
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                              </>
                            ) : (
                              <>
                                Lähetä kartoituspyyntö
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                              </>
                            )}
                          </button>
                          <p className="mt-2 text-center text-[10px] leading-relaxed text-muted-foreground">
                            Ilmainen kartoitus 0 €, ei sido mihinkään.
                            {step === 2 && (
                              <>
                                {" "}
                                Tietojasi käytetään vain yhteydenottoon.{" "}
                                <Link href="/tietosuojaseloste" className="underline">
                                  Tietosuojaseloste
                                </Link>
                                .
                              </>
                            )}
                          </p>
                        </form>
                      </>
                    )}
                  </div>
                </div>

                {/* Home indicator */}
                <div className="flex justify-center pb-2.5 pt-1">
                  <div className="h-1 w-24 rounded-full bg-foreground/15" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})
