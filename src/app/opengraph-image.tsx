import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "Visionary Venture — development preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#0a0a0a",
        color: "#ffffff",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
      }}
    >
      <div style={{ fontSize: 72 }}>{siteConfig.name}</div>
      <div style={{ fontSize: 28, marginTop: 24 }}>
        {siteConfig.description}
      </div>
      <div style={{ fontSize: 22, marginTop: 80 }}>Development preview</div>
    </div>,
    size,
  );
}
