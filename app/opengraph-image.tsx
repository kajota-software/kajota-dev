import { ImageResponse } from "next/og";

export const alt = "Kajota Software | Claridad para su negocio";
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
          background: "#FFFFFF",
          padding: "72px 80px",
          borderTop: "16px solid #0E6B4A",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700, color: "#0E6B4A" }}>
          Kajota Software
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, color: "#16202E", lineHeight: 1.05 }}>
            Deje de manejar su negocio a ciegas.
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#5B6472", lineHeight: 1.35 }}>
            Unimos la información regada de su negocio en un solo sistema, para que sepa cómo le va cuando lo necesite.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#5B6472" }}>
          Equipo costarricense · Turrialba, Costa Rica
        </div>
      </div>
    ),
    size,
  );
}
