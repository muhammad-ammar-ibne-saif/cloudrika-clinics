import { ImageResponse } from "next/og";
import { EYES, EYE_RADIUS, SMILE_PATH, SMILE_WIDTH } from "@/lib/logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", background: "#3358FF" }}>
        <svg viewBox="0 0 64 64" width="128" height="128">
          <path d={SMILE_PATH} fill="none" stroke="#FFFFFF" strokeWidth={SMILE_WIDTH} strokeLinecap="round" />
          {EYES.map((eye) => (
            <circle key={eye.y} cx={eye.x} cy={eye.y} r={EYE_RADIUS} fill="#FFFFFF" />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
