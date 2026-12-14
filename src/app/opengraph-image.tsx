import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { site } from "@/content/site";

// Rendered once at build time into a static PNG.
export const dynamic = "force-static";
export const alt = `${site.name}: ${site.hero.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 64,
        padding: "0 88px",
        background: "#101012",
        backgroundImage: "radial-gradient(rgba(46,204,113,0.22) 2px, transparent 2px)",
        backgroundSize: "28px 28px",
      }}
    >
      <img src={logoSrc} width={300} height={300} alt="" />
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 76, fontWeight: 700, color: "#F0F0EB", letterSpacing: 2 }}>
          DOUBLE Z LABS
        </div>
        <div style={{ fontSize: 38, color: "#2ECC71" }}>{site.hero.tagline}</div>
        <div style={{ width: 110, height: 10, background: "#E8303E", marginTop: 8 }} />
      </div>
    </div>,
    size,
  );
}
