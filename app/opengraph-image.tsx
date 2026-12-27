import { ImageResponse } from "next/og";

export const alt = "Ranjan, Lead AI Infrastructure and Full-Stack Engineer";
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
          padding: "56px 72px",
          background: "#fbf9f4",
          color: "#1b1916",
        }}
      >
        <div style={{ fontSize: 280, letterSpacing: -16, lineHeight: 1, marginLeft: -14 }}>Ranjan</div>
        <div style={{ display: "flex", flexDirection: "column", borderTop: "2px solid #1b1916", paddingTop: 28 }}>
          <div style={{ fontSize: 44, letterSpacing: -1 }}>I build AI agents that can be trusted with real money.</div>
          <div style={{ marginTop: 18, fontSize: 28, color: "#69635a" }}>heyranjan.com</div>
        </div>
      </div>
    ),
    size
  );
}
