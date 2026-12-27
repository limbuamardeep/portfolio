import { ImageResponse } from "next/og";

export const alt = "Amardeep Limbu - Junior Full-Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#f6f6f2",
          color: "#14151b",
          padding: "72px",
          border: "16px solid #e4e4de",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "820px",
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#5d6470",
              marginBottom: 24,
            }}
          >
            SOFTWARE DEVELOPER
          </div>
          <div
            style={{
              fontSize: 76,
              lineHeight: 1.05,
              fontWeight: 750,
              letterSpacing: "-0.04em",
            }}
          >
            Amardeep Limbu
          </div>
          <div
            style={{
              fontSize: 34,
              lineHeight: 1.3,
              color: "#5d6470",
              marginTop: 28,
            }}
          >
            Full-stack web &amp; applied AI
          </div>
        </div>
        <div
          style={{
            width: 128,
            height: 128,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 24,
            background: "#2a3bd0",
            color: "#ffffff",
            fontSize: 84,
            fontWeight: 800,
          }}
        >
          AL
        </div>
      </div>
    ),
    size,
  );
}
