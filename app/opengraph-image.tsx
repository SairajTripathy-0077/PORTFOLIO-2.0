import { ImageResponse } from "next/og";
import { bebas, SITE_NAME } from "./site";

export const alt = `${SITE_NAME} — Full-stack & indie game developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social preview card shown when the site is shared (LinkedIn, X, WhatsApp, Discord...).
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#000",
          color: "#fff",
          fontFamily: "Bebas",
        }}
      >
        <div style={{ display: "flex", fontSize: 56, letterSpacing: 2 }}>
          ST<span style={{ color: "#9ca3af" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 180, lineHeight: 1 }}>{SITE_NAME}</div>
          <div style={{ fontSize: 48, color: "#9ca3af", letterSpacing: 3, marginTop: 16 }}>
            Full-stack · Generative AI · Indie games
          </div>
        </div>
        <div style={{ display: "flex", height: 2, background: "#3f3f46" }} />
      </div>
    ),
    { ...size, fonts: [{ name: "Bebas", data: await bebas(), style: "normal" }] }
  );
}
