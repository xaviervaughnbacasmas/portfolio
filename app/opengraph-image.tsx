import { ImageResponse } from "next/og";

export const alt = "Xavier Vaughn Bacasmas — Mobile & Web Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  const tags = [
    { label: "ANDROID / KOTLIN", color: "#39ff14" },
    { label: "NEXT.JS / REACT", color: "#00f0ff" },
    { label: "FIREBASE", color: "#ffd700" },
    { label: "TAILWIND CSS", color: "#ff2a85" },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#0d0d1a",
          padding: "48px",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#14142b",
            border: "6px solid #00f0ff",
            boxShadow: "12px 12px 0px #000000",
            padding: "48px 56px",
          }}
        >
          {/* Top Arcade HUD */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div
                style={{
                  width: "18px",
                  height: "18px",
                  backgroundColor: "#39ff14",
                }}
              />
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#39ff14",
                  letterSpacing: "2px",
                }}
              >
                PLAYER 1 // XAVIER.DEV
              </span>
            </div>

            <div
              style={{
                display: "flex",
                backgroundColor: "#ffd700",
                color: "#0d0d1a",
                padding: "8px 18px",
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              PORTFOLIO QUEST
            </div>
          </div>

          {/* Center Title & Stack */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 56,
                fontWeight: 900,
                color: "#ffffff",
                lineHeight: 1.1,
              }}
            >
              XAVIER VAUGHN BACASMAS
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 30,
                fontWeight: 600,
                color: "#00f0ff",
              }}
            >
              Mobile &amp; Web Developer • CRUD-Centered Interfaces
            </div>

            <div
              style={{
                display: "flex",
                gap: "14px",
                marginTop: "10px",
              }}
            >
              {tags.map((tag) => (
                <div
                  key={tag.label}
                  style={{
                    display: "flex",
                    backgroundColor: "#0d0d1a",
                    border: `2px solid ${tag.color}`,
                    color: tag.color,
                    padding: "8px 16px",
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  {tag.label}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Footer */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "3px solid #2a2a4a",
              paddingTop: "24px",
            }}
          >
            <span style={{ fontSize: 24, color: "#a0a0cc" }}>
              Davao City, Philippines
            </span>
            <span style={{ fontSize: 24, fontWeight: 700, color: "#ffd700" }}>
              bacasmas-portfolio.vercel.app
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}