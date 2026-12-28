import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Watches Pro";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center",
      justifyContent: "center", background: "#101112", color: "#E8E8E4", fontSize: 96 }}>
      Watches Pro
    </div>,
    size
  );
}