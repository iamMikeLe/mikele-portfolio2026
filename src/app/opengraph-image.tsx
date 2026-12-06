import { ImageResponse } from "next/og";

export const alt = "Mike Le, Fullstack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        background: "#ffffff",
        color: "#363636",
        fontFamily: "serif",
      }}
    >
      <div style={{ fontSize: 112, fontWeight: 700 }}>Mike Le</div>
      <div
        style={{
          marginTop: 24,
          fontSize: 44,
          borderBottom: "6px solid #ec7500",
          paddingBottom: 16,
          alignSelf: "flex-start",
        }}
      >
        Fullstack Developer · Prague, Czech Republic
      </div>
    </div>,
    size,
  );
}
