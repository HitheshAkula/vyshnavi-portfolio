import { ImageResponse } from "next/og";
import { portfolioConfig } from "@/config/portfolio";

export const alt = "Bitra Sri Vyshnavi — Where Logic Meets Grace";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#400F20",
          padding: "64px 72px",
          border: "1px solid rgba(212,175,119,0.4)",
          position: "relative",
        }}
      >
        {/* Inner fine frame */}
        <div
          style={{
            position: "absolute",
            inset: "22px",
            border: "1px solid rgba(212,175,119,0.45)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 1,
          }}
        >
          <span
            style={{
              fontFamily: "Georgia, serif",
              fontSize: 22,
              letterSpacing: "0.28em",
              color: "#D4AF77",
            }}
          >
            {portfolioConfig.personal.monogram}
          </span>
          <span
            style={{
              fontSize: 14,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#D9B8B0",
            }}
          >
            Personal Portfolio
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontFamily: "Georgia, serif",
              fontSize: 74,
              fontWeight: 500,
              color: "#FAF6EF",
              lineHeight: 1.05,
            }}
          >
            {portfolioConfig.personal.fullName}
          </div>
          <div
            style={{
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              fontSize: 34,
              color: "#D4AF77",
            }}
          >
            {portfolioConfig.personal.concept}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(212,175,119,0.35)",
            paddingTop: 24,
            zIndex: 1,
          }}
        >
          <span
            style={{
              fontSize: 16,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#FAF6EF",
              opacity: 0.88,
            }}
          >
            {portfolioConfig.personal.roleLine}
          </span>
          <span
            style={{
              fontSize: 15,
              color: "#D9B8B0",
              letterSpacing: "0.08em",
            }}
          >
            13 Years of Kuchipudi
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
