import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #F5F6FB 0%, #FFFFFF 55%, #F5F6FB 100%)",
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 28,
            background: "linear-gradient(135deg, #7C5CFA, #0EA5A0)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 36,
          }}
        >
          <div style={{ color: "#ffffff", fontSize: 68, fontWeight: 800 }}>F</div>
        </div>
        <div style={{ fontSize: 84, fontWeight: 800, color: "#1B1F2E" }}>Fikrethan</div>
        <div
          style={{
            fontSize: 28,
            color: "#5B6178",
            marginTop: 18,
            maxWidth: 760,
            textAlign: "center",
            display: "flex",
          }}
        >
          Bilgisayar Programcılığı Öğrencisi &amp; Geliştirici
        </div>
        <div style={{ fontSize: 22, color: "#7C5CFA", marginTop: 28 }}>~/fikrethan</div>
      </div>
    ),
    { ...size }
  );
}
