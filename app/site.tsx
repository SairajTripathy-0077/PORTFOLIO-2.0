import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// TODO before deploy: your custom domain. Canonical URLs, sitemap and social previews all use it.
export const SITE_URL = "https://sairajtripathy.dev";

export const SITE_NAME = "Sairaj Tripathy";
export const SITE_DESCRIPTION =
  "Sairaj Tripathy is a full-stack developer and indie game developer studying CSE at NIT Rourkela. He builds with MERN, Next.js, Rust and Generative AI.";

export const bebas = () => readFile(join(process.cwd(), "app/fonts/BebasNeue-Regular.ttf"));

// The "ST." navbar mark, rendered at any square size for the favicon and Apple touch icon.
export async function monogram(px: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000",
          color: "#fff",
          borderRadius: px * 0.22,
          fontFamily: "Bebas",
          fontSize: px * 0.72,
          letterSpacing: px * 0.02,
          paddingTop: px * 0.06,
        }}
      >
        ST<span style={{ color: "#9ca3af" }}>.</span>
      </div>
    ),
    { width: px, height: px, fonts: [{ name: "Bebas", data: await bebas(), style: "normal" }] }
  );
}
