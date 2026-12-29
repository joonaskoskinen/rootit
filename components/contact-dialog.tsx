"use client"

import { useEffect, useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { ArrowRight, CheckCircle2, Loader2, X } from "lucide-react"

const TOPICS = [
  "Uudet verkkosivut",
  "Verkkosivujen uudistus",
  "Ylläpito ja päivitykset",
  "Rikki olevan sivuston korjaus",
  "Muu kysymys",
]

type Status = "idle" | "sending" | "success" | "error"

export function ContactDialog() {
  const [open, setOpen] = useState(false)
  const [topic, setTopic] = useState(TOPICS[0])
  const [status, setStatus] = useState<Status>("idle")

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ category?: string }>).detail
      setTopic(TOPICS.includes(detail?.category ?? "") ? (detail!.category as string) : TOPICS[0])
      setStatus("idle")
      setOpen(true)
    }
    window.addEventListener("openContactDialog", onOpen)
    return () => window.removeEventListener("openContactDialog", onOpen)
  }, [])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const phone = String(data.get("phone") ?? "").trim()
    const description = String(data.get("description") ?? "").trim()

    setStatus("sending")
    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? "").trim(),
          company: "",
          email: String(data.get("email") ?? "").trim(),
          category: topic,
          description: phone ? `${description}\n\nPuhelin: ${phone}` : description,
        }),
      })
      if (!response.ok) throw new Error("Submit failed")
      setStatus("success")
      form.reset()
    } catch {
      setStatus("error")
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[61] max-h-[92dvh] w-[min(92vw,560px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)] duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:p-8">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="eyebrow">Yhteydenotto</p>
              <Dialog.Title className="mt-4 font-display text-3xl leading-tight text-foreground sm:text-4xl">
                {status === "success" ? "Kiitos viestistä." : "Kerro, mitä tarvitset."}
              </Dialog.Title>
              <Dialog.Description className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                {status === "success"
                  ? "Palaamme asiaan vuorokauden sisällä. Yhteydenotto ei sido sinua mihinkään."
                  : "Vastaamme yleensä vuorokauden sisällä. Yhteydenotto ei sido sinua tilaamaan mitään."}
              </Dialog.Description>
            </div>
            <Dialog.Close
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Sulje lomake"
            >
              <X className="size-4" aria-hidden="true" />
            </Dialog.Close>
          </div>

          {status === "success" ? (
            <div role="status" className="success-reveal mt-8 flex flex-col items-start gap-5">
              <CheckCircle2 className="success-check size-10 text-accent" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn btn-primary"
              >
                Sulje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="text-sm text-foreground">
                    Nimi
                  </label>
                  <input id="contact-name" name="name" autoComplete="name" maxLength={120} required className="field" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="text-sm text-foreground">
                    Sähköposti
                  </label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required className="field" placeholder="sinun@yritys.fi" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-topic" className="text-sm text-foreground">
                    Aihe
                  </label>
                  <select id="contact-topic" name="topic" value={topic} onChange={(event) => setTopic(event.target.value)} className="field">
                    {TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-phone" className="text-sm text-foreground">
                    Puhelin <span className="text-muted-foreground">(valinnainen)</span>
                  </label>
                  <input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className="field" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className="text-sm text-foreground">
                  Viesti
                </label>
                <textarea
                  id="contact-message"
                  name="description"
                  rows={4}
                  maxLength={5000}
                  required
                  className="field resize-y"
                  placeholder="Millaiset sivut tarvitset, tai mikä nykyisissä sivuissa mättää?"
                />
              </div>

              {status === "error" && (
                <p role="alert" className="text-sm text-destructive">
                  Lähetys ei onnistunut. Yritä uudelleen tai lähetä sähköpostia osoitteeseen{" "}
                  <a href="mailto:joonas@sivusi.com" className="underline">
                    joonas@sivusi.com
                  </a>
                  .
                </p>
              )}

              <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted-foreground">Vastaamme yleensä vuorokauden sisällä.</p>
                <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
                  {status === "sending" ? (
                    <>
                      Lähetetään
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Lähetä viesti
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
