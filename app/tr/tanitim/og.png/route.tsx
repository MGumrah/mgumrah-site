import { ImageResponse } from "next/og";

export const dynamic = "force-static";

/**
 * Bağlantı WhatsApp'ta paylaşılınca çıkan kart. Sitenin genel kartı "Kişisel
 * Website" dediği için bu sayfanın kendi kartı var (yazım: app/portal/og.png).
 */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 80px",
          background: "linear-gradient(135deg, #102a43 0%, #0b1c2e 100%)",
          color: "#f0f4f8",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 38, fontWeight: 700 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#f0f4f8",
              color: "#102a43",
              fontSize: 36,
              fontWeight: 800
            }}
          >
            M
          </div>
          MGumrah
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 800, lineHeight: 1.06, letterSpacing: -3, maxWidth: 980 }}>
          Satış, sevkiyat ve finans tek uygulamada
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#9fd3ec" }}>iPhone, Android ve Windows</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
