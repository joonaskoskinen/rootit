"use client"

import { useState, type FormEvent } from "react"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"

export function WebsiteRepairForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus("sending")
    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          company: data.get("company"),
          email: data.get("email"),
          category: "Verkkosivujen ongelman kartoitus",
          description: `Verkkosivuston osoite: ${data.get("website") || "Ei annettu"}\n\nOngelman kuvaus:\n${data.get("description")}`,
        }),
      })
      if (!response.ok) throw new Error("Lähetys epäonnistui")
      setStatus("success")
      form.reset()
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="success-reveal rounded-2xl border border-border bg-background/40 p-7">
        <CheckCircle2 className="success-check mb-4 size-8 text-accent" aria-hidden="true" />
        <h3 className="text-xl font-medium text-foreground">Kiitos yhteydenotosta!</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">Palaamme asiaan vuorokauden sisällä.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="repair-name" className="text-sm font-medium text-foreground">
            Nimi
          </label>
          <input className="field" id="repair-name" name="name" autoComplete="name" maxLength={120} required />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="repair-company" className="text-sm font-medium text-foreground">
            Yritys <span className="font-normal text-muted-foreground">(valinnainen)</span>
          </label>
          <input className="field" id="repair-company" name="company" autoComplete="organization" maxLength={120} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="repair-email" className="text-sm font-medium text-foreground">
          Sähköposti
        </label>
        <input className="field" id="repair-email" name="email" type="email" autoComplete="email" maxLength={254} required />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="repair-website" className="text-sm font-medium text-foreground">
          Verkkosivuston osoite <span className="font-normal text-muted-foreground">(valinnainen)</span>
        </label>
        <input className="field" id="repair-website" name="website" type="url" placeholder="https://" maxLength={2048} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="repair-description" className="text-sm font-medium text-foreground">
          Kuvaus ongelmasta
        </label>
        <textarea className="field min-h-36 resize-y" id="repair-description" name="description" maxLength={5000} required />
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          Lähetys ei onnistunut. Yritä uudelleen tai ota yhteyttä:{" "}
          <a className="underline" href="mailto:joonas@sivusi.com">
            joonas@sivusi.com
          </a>
          .
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className="btn btn-primary group self-start disabled:opacity-60">
        {status === "sending" ? (
          <>
            Lähetetään
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          </>
        ) : (
          <>
            Pyydä maksuton kartoitus
            <ArrowRight className="arrow-slide size-4" aria-hidden="true" />
          </>
        )}
      </button>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Yhteydenotto ei sido sinua mihinkään. Palaamme asiaan vuorokauden sisällä.
      </p>
    </form>
  )
}
