import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0c1015",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          color: "#faf8f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="20" stroke="#faf8f5" strokeWidth="3" />
            <path d="M13 24c2.75-7.5 8.25-7.5 11 0s8.25 7.5 11 0" stroke="#c96a2c" strokeWidth="3.4" strokeLinecap="round" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>{site.shortName}</span>
            <span style={{ fontSize: 18, letterSpacing: 6, color: "#aab3bf", textTransform: "uppercase" }}>
              {site.descriptor}
            </span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <span style={{ fontSize: 50, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>
            Seu motor de volta à operação,
          </span>
          <span style={{ fontSize: 50, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, color: "#e08a4c" }}>
            com laudo e garantia.
          </span>
        </div>
        <div style={{ display: "flex", gap: 36, fontSize: 22, color: "#aab3bf" }}>
          <span>Rebobinagem</span>
          <span>Manutenção preventiva</span>
          <span>Balanceamento</span>
          <span>Bombas</span>
        </div>
      </div>
    ),
    size,
  );
}
