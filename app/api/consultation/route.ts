import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5
const MIN_FILL_TIME_MS = 700
const submissions = new Map<string, number[]>()

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character] ?? character)

const clean = (value: unknown, maxLength: number) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : ""

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)

function getClientKey(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0].trim()
  return request.headers.get("x-real-ip") ?? "unknown"
}

function isRateLimited(key: string) {
  const now = Date.now()
  const recent = (submissions.get(key) ?? []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS)
  if (recent.length >= RATE_LIMIT_MAX) {
    submissions.set(key, recent)
    return true
  }
  recent.push(now)
  submissions.set(key, recent)
  if (submissions.size > 5000) submissions.clear()
  return false
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: "Sähköpostipalvelua ei ole määritetty." }, { status: 500 })
    }

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Pyyntö ei kelpaa." }, { status: 400 })
    }

    // Honeypot and instant-submission checks silently accept bots without sending mail.
    if (clean((body as Record<string, unknown>).honeypot, 200)) {
      return NextResponse.json({ success: true })
    }
    const elapsedMs = (body as Record<string, unknown>).elapsedMs
    if (typeof elapsedMs === "number" && elapsedMs >= 0 && elapsedMs < MIN_FILL_TIME_MS) {
      return NextResponse.json({ success: true })
    }

    if (isRateLimited(getClientKey(request))) {
      return NextResponse.json(
        { error: "Liian monta lähetystä. Yritä hetken kuluttua uudelleen." },
        { status: 429 },
      )
    }

    const payload = body as Record<string, unknown>
    const name = clean(payload.name, 120)
    const company = clean(payload.company, 160)
    const email = clean(payload.email, 200)
    const phone = clean(payload.phone, 60)
    const website = clean(payload.website ?? payload.siteUrl ?? payload.currentSite, 300)
    const category = clean(payload.category, 80)
    const message = clean(payload.message ?? payload.description, 5000)

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Nimi, sähköposti ja viesti ovat pakollisia." },
        { status: 400 },
      )
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Tarkista sähköpostiosoite." }, { status: 400 })
    }
    if (website && !/^https?:\/\//i.test(website)) {
      return NextResponse.json({ error: "Anna nykyisten sivujen osoite muodossa https://..." }, { status: 400 })
    }

    const safe = {
      name: escapeHtml(name),
      company: escapeHtml(company),
      email: escapeHtml(email),
      phone: escapeHtml(phone),
      website: escapeHtml(website),
      category: escapeHtml(category),
      message: escapeHtml(message).replace(/\n/g, "<br>"),
    }

    const resend = new Resend(apiKey)
    const { error: sendError } = await resend.emails.send({
      from: "Sivusi.com <joonas@sivusi.com>",
      to: "joonas@sivusi.com",
      subject: `Uusi yhteydenotto: ${safe.name}`,
      html: `<h2>Uusi Sivusi.comin yhteydenotto</h2><p><strong>Nimi:</strong> ${safe.name}</p><p><strong>Yritys:</strong> ${safe.company || "Ei annettu"}</p><p><strong>Sähköposti:</strong> ${safe.email}</p><p><strong>Puhelin:</strong> ${safe.phone || "Ei annettu"}</p><p><strong>Nykyiset sivut:</strong> ${safe.website || "Ei annettu"}</p><p><strong>Aihe:</strong> ${safe.category || "Ei valittu"}</p><h3>Viesti:</h3><p>${safe.message}</p>`,
      text: `Uusi Sivusi.comin yhteydenotto\n\nNimi: ${name}\nYritys: ${company || "Ei annettu"}\nSähköposti: ${email}\nPuhelin: ${phone || "Ei annettu"}\nNykyiset sivut: ${website || "Ei annettu"}\nAihe: ${category || "Ei valittu"}\n\nViesti:\n${message}`,
    })

    if (sendError) {
      return NextResponse.json({ error: "Viestin lähetys epäonnistui. Yritä uudelleen." }, { status: 502 })
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error sending consultation request:", error)
    return NextResponse.json({ error: "Viestin lähetys epäonnistui. Yritä uudelleen." }, { status: 500 })
  }
}
