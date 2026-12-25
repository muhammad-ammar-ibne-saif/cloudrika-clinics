import { ImageResponse } from "next/og";
import { MOON_PATH, TOOTH_IN_LOGO, TOOTH_PATH } from "@/lib/logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", background: "#0C2340" }}>
        <svg viewBox="0 0 64 64" width="132" height="132">
          <path d={MOON_PATH} fill="#3358FF" />
          <path d={TOOTH_PATH} transform={TOOTH_IN_LOGO} fill="#FFFFFF" />
        </svg>
      </div>
    ),
    size,
  );
}
