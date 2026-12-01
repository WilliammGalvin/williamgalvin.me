import { ImageResponse } from "next/og";

export const alt = "William Galvin — Systems Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f7f5f0",
          color: "#18181b",
          padding: "64px",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "20px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#5a5a60",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              background: "#1f5c43",
            }}
          />
          williamgalvin.me
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "86px",
              fontWeight: 700,
              letterSpacing: "-0.055em",
              lineHeight: 1,
            }}
          >
            William Galvin
          </div>
          <div style={{ fontSize: "34px", color: "#1f5c43" }}>
            Systems Developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "22px",
            color: "#5a5a60",
          }}
        >
          <span>Systems · Trading · Compilers</span>
          <span>Portfolio</span>
        </div>

        <div
          style={{
            position: "absolute",
            right: "-130px",
            top: "-190px",
            width: "560px",
            height: "560px",
            borderRadius: "9999px",
            background: "#1f5c43",
            opacity: 0.09,
          }}
        />
      </div>
    ),
    {
      ...size,
    },
  );
}
