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
          background: "#b63f22",
          color: "#f6f2ea",
        }}
      >
        <div style={{ fontSize: 280, letterSpacing: -16, lineHeight: 1, marginLeft: -14 }}>Ranjan</div>
        <div style={{ display: "flex", flexDirection: "column", borderTop: "2px solid #f6f2ea", paddingTop: 28 }}>
          <div style={{ fontSize: 44, letterSpacing: -1 }}>AI and fintech engineer</div>
          <div style={{ marginTop: 18, fontSize: 28, color: "#f6f2ea" }}>heyranjan.com</div>
        </div>
      </div>
    ),
    size
  );
}
