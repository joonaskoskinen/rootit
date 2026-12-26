import { ImageResponse } from "next/og"
import { SITE } from "@/lib/site"

export const alt = "Sivusi.com – nettisivut, SEO ja GEO"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#080d0f",
          color: "#f2f5f2",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: "#3dd6c7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#071513",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            S
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: -1 }}>sivusi.</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 80,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -3,
              maxWidth: 1000,
            }}
          >
            Nettisivut, jotka <span style={{ color: "#8ce8dc" }}>tuovat asiakkaita.</span>
          </div>
          <div style={{ fontSize: 32, color: "#b5c4c0", maxWidth: 900 }}>
            Nettisivut, sivujen uudistus, SEO ja GEO. Ilmainen kartoitus 0 €.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "16px 30px",
              borderRadius: 999,
              background: "#3dd6c7",
              fontSize: 28,
              fontWeight: 600,
              color: "#071513",
            }}
          >
            Pyydä ilmainen kartoitus
          </div>
          <div style={{ fontSize: 26, color: "#b5c4c0" }}>{SITE.url.replace("https://", "")}</div>
        </div>
      </div>
    ),
    size,
  )
}
