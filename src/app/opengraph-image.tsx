import { ImageResponse } from "next/og";
import { MOON_PATH, TOOTH_IN_LOGO, TOOTH_PATH } from "@/lib/logo";

export const alt = "Your clinic closes at six. Your patients don’t. Cloudrika, for dental and aesthetic clinics.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const hours = Array.from({ length: 12 }, (_, index) => index);
const enquiries: Record<number, string> = { 4: "#F4A99A", 6: "#F4A99A", 8: "#3358FF" };

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0C2340", color: "#FFFFFF" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 780, padding: 72 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 58, lineHeight: 1.15, letterSpacing: -1 }}>
            <span>Your clinic closes at six.</span>
            <span>Your patients don’t.</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 32 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12, fontSize: 40 }}>
              <svg viewBox="0 0 64 64" width="64" height="64">
                <path d={MOON_PATH} fill="#3358FF" />
                <path d={TOOTH_PATH} transform={TOOTH_IN_LOGO} fill="#FFFFFF" />
              </svg>
              cloudrika
            </div>
            <span style={{ color: "#D5DEE5" }}>Websites and AI front desk for dental and aesthetic clinics</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          {hours.map((hour) => (
            <div
              key={hour}
              style={{
                display: "flex",
                flex: 1,
                alignItems: "center",
                padding: "0 28px",
                background: hour < 3 || hour > 10 ? "#EFF3F6" : "#0C2340",
                borderTop: "1px solid #4F6275",
                borderLeft: "1px solid #4F6275",
              }}
            >
              {enquiries[hour] ? <div style={{ display: "flex", width: "100%", height: 34, borderRadius: 6, background: enquiries[hour] }} /> : null}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
