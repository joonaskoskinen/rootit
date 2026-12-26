"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

const inputClass =
  "w-full rounded-lg border border-border bg-background/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
const labelClass = "text-sm font-medium text-foreground"

export function ContactForm({ category = "Yleinen" }: { category?: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState(category)
  const formRef = useRef<HTMLFormElement>(null)
  const startedAt = useRef(Date.now())

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ category?: unknown }>).detail
      if (typeof detail?.category === "string") setSelectedCategory(detail.category)
      const field = formRef.current?.querySelector<HTMLElement>(
        'input:not([type="hidden"]):not([name="honeypot"]), textarea',
      )
      field?.focus({ preventScroll: true })
    }
    window.addEventListener("openConsultationForm", handleOpen)
    return () => window.removeEventListener("openConsultationForm", handleOpen)
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const payload = {
      name: String(formData.get("name") ?? ""),
      company: String(formData.get("company") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      website: String(formData.get("website") ?? ""),
      category: selectedCategory,
      message: String(formData.get("message") ?? ""),
      honeypot: String(formData.get("honeypot") ?? ""),
      elapsedMs: Date.now() - startedAt.current,
    }

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.error ?? "Jokin meni pieleen. Yritä uudelleen.")
      setIsSubmitted(true)
    } catch (err) {
      setError(
        err instanceof Error && err.message !== "Failed to fetch"
          ? err.message
          : "Jokin meni pieleen. Yritä uudelleen tai lähetä sähköpostia suoraan.",
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div
        role="status"
        className="success-reveal glass-surface flex flex-col items-start justify-center rounded-2xl border p-7 sm:p-8"
      >
        <div className="success-check mb-5 flex size-14 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2 className="size-7 text-primary" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-medium text-foreground">Kiitos yhteydenotosta!</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Palaan asiaan mahdollisimman pian.
        </p>
        <button
          type="button"
          onClick={() => {
            setIsSubmitted(false)
            startedAt.current = Date.now()
          }}
          className="mt-6 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Lähetä uusi viesti
        </button>
      </div>
    )
  }

  return (
    <form
      id="kartoitus-lomake"
      ref={formRef}
      onSubmit={handleSubmit}
      className="relative flex flex-col gap-4 scroll-mt-28"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-name" className={labelClass}>
            Nimi *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Oma nimi"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-company" className={labelClass}>
            Yritys
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Yrityksen nimi"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className={labelClass}>
            Sähköposti *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="sinun@sahkoposti.fi"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-phone" className={labelClass}>
            Puhelin (valinnainen)
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="040 123 4567"
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-website" className={labelClass}>
          Nykyiset sivut (valinnainen)
        </label>
        <input
          id="contact-website"
          name="website"
          type="url"
          inputMode="url"
          placeholder="https://esimerkki.fi"
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className={labelClass}>
          Viesti *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Kerro lyhyesti, mitä tarvitset."
          className={cn(inputClass, "resize-y")}
        />
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-honeypot">Älä täytä tätä kenttää</label>
        <input id="contact-honeypot" name="honeypot" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="category" value={selectedCategory} />

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className="glass-primary inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-6 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-70 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Lähetetään…
            </>
          ) : (
            <>
              Lähetä viesti
              <ArrowRight className="size-4" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Ei sido mihinkään. Tietojasi käsitellään{" "}
          <Link href="/tietosuoja" className="text-primary underline-offset-4 hover:underline">
            tietosuojaselosteen
          </Link>{" "}
          mukaisesti.
        </p>
      </div>
    </form>
  )
}
