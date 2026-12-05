import { ImageResponse } from "next/og";

export const alt =
  "Moodrop — Your Saved Inspiration, Your Wallpaper. Android app turning Pinterest Pins into rotating wallpapers.";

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
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#F6F1EA",
          color: "#1F1B16",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                backgroundColor: "#171411",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "18px",
                  height: "24px",
                  borderRadius: "10px 10px 10px 10px",
                  backgroundColor: "#C65D3B",
                }}
              />
            </div>
            <span
              style={{
                fontSize: "34px",
                fontWeight: 500,
                letterSpacing: "-0.02em",
              }}
            >
              Moodrop
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "999px",
              border: "1px solid #DED5CA",
              backgroundColor: "#FAF7F2",
              padding: "10px 22px",
              fontSize: "20px",
              fontFamily: "sans-serif",
              color: "#6B625A",
            }}
          >
            Coming soon to Android
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "76px",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Your saved inspiration.</span>
            <span style={{ color: "#C65D3B", fontStyle: "italic" }}>
              Your wallpaper.
            </span>
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              color: "#6B625A",
              fontFamily: "sans-serif",
              maxWidth: "820px",
            }}
          >
            Turn your favorite Pinterest Pins into automatically rotating phone
            wallpapers.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #DED5CA",
            paddingTop: "24px",
            fontSize: "20px",
            fontFamily: "sans-serif",
            color: "#6B625A",
          }}
        >
          <span>Curated boards &middot; Custom intervals &middot; Local-first privacy</span>
          <span style={{ color: "#1F1B16", fontWeight: 600 }}>moodrop.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
