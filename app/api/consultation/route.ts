import { NextResponse } from "next/server"
import { z } from "zod"
import { Resend } from "resend"
import { appendFile, mkdir } from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { SITE } from "@/lib/site"

export const runtime = "nodejs"

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5
const MIN_FILL_TIME_MS = 2000
const recentRequests = new Map<string, number[]>()

const kartoitusSchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(120).optional().default(""),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional().default(""),
  website: z.string().trim().max(300).optional().default(""),
  message: z.string().trim().min(5).max(5000),
  honeypot: z.string().max(200).optional().default(""),
  startedAt: z.number(),
})

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = (recentRequests.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
  if (timestamps.length >= RATE_LIMIT_MAX) {
    recentRequests.set(ip, timestamps)
    return true
  }
  timestamps.push(now)
  recentRequests.set(ip, timestamps)
  return false
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ")
}

export async function POST(request: Request) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: "Virheellinen pyyntö." }, { status: 400 })
  }

  const parsed = kartoitusSchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json({ error: "Tarkista lomakkeen tiedot." }, { status: 400 })
  }
  const data = parsed.data

  // Honeypot filled or submitted faster than a human could: pretend success, send nothing.
  // Browsers autofill can copy a real field value into the visually hidden honeypot,
  // so a value that duplicates one of the user's own answers does not count as spam.
  const realValues = [data.name, data.company, data.email, data.phone, data.website, data.message]
  const honeypotValue = data.honeypot.trim()
  const honeypotFilled =
    honeypotValue !== "" && !realValues.some((value) => value.trim() === honeypotValue)

  if (honeypotFilled || Date.now() - data.startedAt < MIN_FILL_TIME_MS) {
    return NextResponse.json({ success: true })
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Liian monta lähetystä. Yritä hetken kuluttua uudelleen." }, { status: 429 })
  }

  const record = {
    ...data,
    honeypot: undefined,
    receivedAt: new Date().toISOString(),
  }

  const apiKey = process.env.RESEND_API_KEY

  if (apiKey) {
    const resend = new Resend(apiKey)
    const rows: [string, string][] = [
      ["Nimi", data.name],
      ["Yritys", data.company],
      ["Sähköposti", data.email],
      ["Puhelin", data.phone],
      ["Nykyisen sivuston osoite", data.website],
      ["Viesti", data.message],
    ]
    const htmlRows = rows
      .filter(([, value]) => value !== "")
      .map(
        ([label, value]) =>
          `<tr><td style="padding:6px 12px 6px 0;vertical-align:top;color:#555555;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:6px 0;vertical-align:top">${escapeHtml(value).replace(/\n/g, "<br />")}</td></tr>`,
      )
      .join("")
    const textBody = rows
      .filter(([, value]) => value !== "")
      .map(([label, value]) => `${label}: ${value}`)
      .join("\n")

    const { error } = await resend.emails.send({
      from: `${SITE.name} <${SITE.email}>`,
      to: SITE.email,
      replyTo: data.email,
      subject: `Ilmainen kartoitus: ${singleLine(data.name)}${data.company ? ` (${singleLine(data.company)})` : ""}`,
      html: `<h2 style="font-family:sans-serif">Uusi kartoituspyyntö – ${escapeHtml(SITE.name)}</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${htmlRows}</table>`,
      text: `Uusi kartoituspyyntö – ${SITE.name}\n\n${textBody}\n`,
    })

    if (error) {
      console.log("[v0] Resend error:", error)
      return NextResponse.json(
        { error: "Lähetyksessä tapahtui virhe. Yritä uudelleen tai lähetä sähköpostia info@sivusi.com." },
        { status: 502 },
      )
    }
    return NextResponse.json({ success: true })
  }

  // No email provider configured: keep the form usable in development/preview,
  // but never pretend a production submission was delivered.
  if (process.env.NODE_ENV !== "production") {
    try {
      const dir = path.join(os.tmpdir(), "sivusi-kartoitus")
      await mkdir(dir, { recursive: true })
      await appendFile(path.join(dir, "pyynnot.jsonl"), `${JSON.stringify(record)}\n`, "utf8")
    } catch (writeError) {
      console.log("[v0] Local kartoitus outbox write failed:", writeError)
    }
    console.log("[v0] RESEND_API_KEY missing – kartoituspyyntö saved to local dev outbox.")
    return NextResponse.json({ success: true })
  }

  console.log("[v0] RESEND_API_KEY missing in production – kartoitus submission not delivered.")
  return NextResponse.json(
    { error: "Lomakkeen lähetys ei ole juuri nyt käytössä. Lähetä sähköpostia info@sivusi.com." },
    { status: 503 },
  )
}
