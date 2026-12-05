import { ImageResponse } from "next/og";

export const alt = "Sameer Ali — Full Stack Developer, AI Developer & SDE";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card shown when the site is shared on LinkedIn, WhatsApp, X or Slack. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f2f1ee", padding: "64px 72px", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, letterSpacing: 4, color: "#3a3a3a" }}>
          <div style={{ width: 18, height: 18, background: "#e5341d" }} />
          FULL STACK · AI DEVELOPER · SDE · 3.5+ YEARS
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 800, color: "#141414", letterSpacing: -5, lineHeight: 1 }}>Sameer Ali</div>
          <div style={{ display: "flex", fontSize: 54, fontWeight: 700, marginTop: 18, color: "#141414", letterSpacing: -1 }}>
            Builds full-stack products and&nbsp;<span style={{ color: "#e5341d" }}>AI systems</span>.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "3px solid #141414", paddingTop: 24, fontSize: 26, color: "#3a3a3a" }}>
          <span>React · Next.js · Node.js · Python · .NET · RAG</span>
          <span style={{ background: "#e5341d", color: "#fff", padding: "10px 18px", fontWeight: 700 }}>Ex-TCS · Open to relocate</span>
        </div>
      </div>
    ),
    size
  );
}
