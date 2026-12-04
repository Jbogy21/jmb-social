import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data";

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
          justifyContent: "space-between",
          background: "#121010",
          color: "#efe7d6",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, letterSpacing: "0.08em" }}>
          JMB <span style={{ color: "#f0724a", marginLeft: 14 }}>SOCIAL</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1, maxWidth: 1000 }}>
            Be impossible to ignore.
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "rgba(239, 231, 214, 0.7)" }}>
            {siteConfig.descriptor} · Billingshurst, West Sussex
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
