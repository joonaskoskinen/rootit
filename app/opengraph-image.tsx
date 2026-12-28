import { ImageResponse } from "next/og"

export const alt = "Sivusi.com – verkkosivut ja verkkosivujen uudistus"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background:
          "radial-gradient(circle at 82% 18%, rgba(91, 75, 255, 0.4), transparent 46%), radial-gradient(circle at 0% 100%, rgba(198, 246, 90, 0.12), transparent 36%), #08070f",
        color: "#f4f3fa",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 76,
            height: 76,
            borderRadius: 22,
            background: "#5b4bff",
            color: "#ffffff",
            fontSize: 54,
            fontWeight: 800,
          }}
        >
          S
        </div>
        <div style={{ display: "flex", fontSize: 46, fontWeight: 700, letterSpacing: "-0.02em" }}>
          <span>sivusi</span>
          <span style={{ color: "#c6f65a" }}>.com</span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 960 }}>
        <div style={{ display: "flex", fontSize: 70, lineHeight: 1.06, fontWeight: 700, letterSpacing: "-0.03em" }}>
          Verkkosivut uuteen uskoon.
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#b9b4d6" }}>
          Uudet verkkosivut ja vanhojen sivujen uudistus pienyrityksille.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", fontSize: 24, color: "#c6f65a", fontWeight: 600 }}>sivusi.com</div>
        <div
          style={{
            display: "flex",
            borderRadius: 14,
            padding: "18px 28px",
            background: "#5b4bff",
            color: "#ffffff",
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          Pyydä tarjous
        </div>
      </div>
    </div>,
    { ...size },
  )
}
