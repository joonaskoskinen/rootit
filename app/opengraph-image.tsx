import { ImageResponse } from "next/og"
import { SITE } from "@/lib/site"

export const alt = "Sivusi.com – nettisivut, SEO ja GEO pk-yrityksille"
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
          background: "linear-gradient(135deg, #0b1416 0%, #101b1f 55%, #141a2b 100%)",
          color: "#eef6f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              background: "#3dd6c7",
              boxShadow: "0 0 24px rgba(61,214,199,0.7)",
            }}
          />
          <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: -0.5 }}>Sivusi.com</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 960,
            }}
          >
            Nettisivut, jotka tekevät työnsä.
          </div>
          <div style={{ fontSize: 32, color: "#a7bcba", maxWidth: 900 }}>
            Nettisivut, sivujen uudistus, SEO ja GEO pk-yrityksille.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "14px 26px",
              borderRadius: 14,
              border: "1px solid rgba(157,241,231,0.4)",
              background: "rgba(61,214,199,0.14)",
              fontSize: 28,
              fontWeight: 600,
              color: "#9df1e7",
            }}
          >
            Ilmainen kartoitus 0 €
          </div>
          <div style={{ fontSize: 26, color: "#a7bcba" }}>{SITE.url.replace("https://", "")}</div>
        </div>
      </div>
    ),
    size,
  )
}
