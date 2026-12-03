import { ImageResponse } from "next/og";

export const alt = "DeepBio Academy — Bioinformatics, Computational Biology & Life Science AI";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// DeepBio brand tokens
const BRAND = "#226091";
const BRAND_TINT = "#e3edf6";
const INK = "#14212d";
const INK_MUTED = "#4b5b69";
const HAIRLINE = "#d6dee5";

const MARK_PATHS = [
  "M4 4C4 4 7 6 12 12S20 20 20 20",
  "M20 4C20 4 17 6 12 12S4 20 4 20",
  "M6.5 6.5H4",
  "M17.5 6.5H20",
  "M6.5 17.5H4",
  "M17.5 17.5H20",
  "M9 9H7.5",
  "M16.5 9H15",
  "M9 15H7.5",
  "M16.5 15H15",
];

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#ffffff",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            {MARK_PATHS.map((d) => (
              <path key={d} d={d} stroke={BRAND} strokeWidth="2.2" strokeLinecap="round" />
            ))}
          </svg>
          <span style={{ fontSize: "34px", fontWeight: 700, color: INK, letterSpacing: "-0.5px" }}>
            DeepBio
          </span>
        </div>

        {/* Title block */}
        <div style={{ display: "flex", marginTop: "56px", gap: "28px" }}>
          <div style={{ width: "6px", borderRadius: "3px", backgroundColor: BRAND }} />
          <div style={{ display: "flex", flexDirection: "column", maxWidth: "980px" }}>
            <span
              style={{
                fontSize: "18px",
                fontWeight: 600,
                color: BRAND,
                letterSpacing: "2.4px",
                textTransform: "uppercase",
              }}
            >
              DeepBio Academy
            </span>
            <span
              style={{
                fontSize: "56px",
                fontWeight: 700,
                color: INK,
                lineHeight: 1.12,
                letterSpacing: "-1px",
                marginTop: "12px",
              }}
            >
              Accelerating life science with bioinformatics and AI
            </span>
            <span style={{ fontSize: "22px", color: INK_MUTED, lineHeight: 1.45, marginTop: "18px" }}>
              Training in single-cell and bulk RNA-seq, AI drug discovery (CADD), GROMACS molecular
              dynamics and multi-omics research.
            </span>
          </div>
        </div>

        {/* Tags + footer band */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "auto",
            paddingTop: "24px",
            borderTop: `1px solid ${HAIRLINE}`,
          }}
        >
          <div style={{ display: "flex", gap: "10px" }}>
            {["Single-cell RNA-seq", "AI drug discovery", "Nextflow workflows", "Publication mentorship"].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "9999px",
                    backgroundColor: BRAND_TINT,
                    color: BRAND,
                    fontSize: "15px",
                    fontWeight: 600,
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>
          <span style={{ fontSize: "18px", fontWeight: 600, color: BRAND }}>deepbioacademy.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
