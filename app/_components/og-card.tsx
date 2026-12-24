import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { portfolio } from "../content";

// Shared layout for the social preview images (Open Graph / Twitter) of the home page and case studies.
// Rendered by next/og (Satori): inline styles only, and every element with several children needs display: flex.

export const ogSize = { width: 1200, height: 630 };

async function dataUrl(publicPath: string, mime: string) {
  const file = await readFile(join(process.cwd(), "public", publicPath));
  return `data:${mime};base64,${file.toString("base64")}`;
}

function clamp(text: string, max: number) {
  return text.length <= max ? text : `${text.slice(0, max).replace(/[\s,.;:—-]+\S*$/, "")}…`;
}

type OgCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  accent?: string;
  /** Path under public/ of a portrait shown on the right. */
  portrait?: string;
};

export async function renderOgCard({ eyebrow, title, description, accent = "#b59cff", portrait }: OgCardProps) {
  const [logo, portraitSrc] = await Promise.all([
    dataUrl("teds-logo.png", "image/png"),
    portrait ? dataUrl(portrait, portrait.endsWith(".png") ? "image/png" : "image/jpeg") : Promise.resolve(undefined),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          // Iridescent glows. Drawn as backgrounds of the canvas itself: Satori leaves hard edges
          // on gradient boxes that overflow the canvas.
          backgroundColor: "#09070f",
          backgroundImage: `radial-gradient(circle at 84% 18%, ${accent}5c 0%, ${accent}00 42%), radial-gradient(circle at 8% 100%, #7a5cff3d 0%, #7a5cff00 45%)`,
          color: "#f5f2ff",
          padding: 72,
          fontFamily: "Geist",
        }}
      >

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, letterSpacing: 3, textTransform: "uppercase", color: accent }}>
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: accent, display: "flex" }} />
            {eyebrow}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: portraitSrc ? 640 : 960 }}>
            <div style={{ fontSize: title.length > 24 ? 68 : 84, lineHeight: 1.05, letterSpacing: -2, display: "flex" }}>{title}</div>
            <div style={{ fontSize: 30, lineHeight: 1.4, color: "#c9c2dd", display: "flex" }}>{clamp(description, 150)}</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> only */}
            <img src={logo} width={56} height={56} alt="" />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 26 }}>{portfolio.name}</span>
              <span style={{ fontSize: 22, color: "#9d95b5" }}>{portfolio.role}</span>
            </div>
          </div>
        </div>

        {portraitSrc && (
          <div style={{ display: "flex", alignItems: "center", position: "relative", marginLeft: 48 }}>
            <div style={{ display: "flex", padding: 10, borderRadius: 36, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> only */}
              <img src={portraitSrc} width={340} height={422} alt="" style={{ borderRadius: 28, objectFit: "cover" }} />
            </div>
          </div>
        )}
      </div>
    ),
    ogSize,
  );
}
