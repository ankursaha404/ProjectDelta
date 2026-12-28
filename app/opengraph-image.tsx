import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 96, background: "#000", color: "#fff" }}>
        <div style={{ fontSize: 96, letterSpacing: -3 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#a3a3a3" }}>{siteConfig.tagline}</div>
      </div>
    ),
    size,
  );
}
