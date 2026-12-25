import { ImageResponse } from "next/og";
import { EYES, EYE_RADIUS, SMILE_PATH, SMILE_WIDTH } from "@/lib/logo";

export const alt = "Your clinic closes at six. Your patients don’t. Cloudrika, for dental and aesthetic clinics.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", background: "#FFFFFF", color: "#0C2340" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 730, paddingLeft: 72 }}>
          <span style={{ fontSize: 56, letterSpacing: -1 }}>Your clinic closes at six.</span>
          <span style={{ fontSize: 56, letterSpacing: -1, color: "#3358FF" }}>Your patients don’t.</span>
          <span style={{ marginTop: 36, fontSize: 30, color: "#4A5D7A" }}>Cloudrika, for dental and aesthetic clinics</span>
        </div>
        <svg viewBox="0 0 64 64" width="400" height="400">
          <path d={SMILE_PATH} fill="none" stroke="#3358FF" strokeWidth={SMILE_WIDTH} strokeLinecap="round" />
          {EYES.map((eye) => (
            <circle key={eye.y} cx={eye.x} cy={eye.y} r={EYE_RADIUS} fill="#0C2340" />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
