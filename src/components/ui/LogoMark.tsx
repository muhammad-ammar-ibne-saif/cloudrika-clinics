import { EYES, EYE_RADIUS, SMILE_PATH, SMILE_WIDTH } from "@/lib/logo";
import { cn } from "@/lib/utils";

type Props = {
  size?: number | string;
  tone?: "colour" | "mono";
  motion?: "idle" | "loading" | "arrive" | "still";
  className?: string;
};

const BOX = 64;

const rolls = {
  idle: "animate-smile",
  loading: "animate-smile-fast",
  arrive: "animate-smile-once",
  still: "",
} as const;

const share = (value: number): string => `${(value / BOX) * 100}%`;

export default function LogoMark({ size = 32, tone = "colour", motion = "idle", className }: Props) {
  const mono = tone === "mono";

  return (
    <span aria-hidden="true" className={cn("relative inline-block shrink-0", className)} style={{ width: size, height: size }}>
      <span data-roll className={cn("absolute inset-0 will-change-transform", rolls[motion])}>
        <svg viewBox={`0 0 ${BOX} ${BOX}`} className="block h-full w-full">
          <path
            d={SMILE_PATH}
            fill="none"
            strokeWidth={SMILE_WIDTH}
            strokeLinecap="round"
            className={mono ? "stroke-current" : "stroke-curing"}
          />
        </svg>
        {EYES.map((eye) => (
          <span
            key={eye.y}
            className={cn("absolute rounded-full", mono ? "bg-current" : "bg-ink", motion !== "still" && "animate-blink")}
            style={{
              left: share(eye.x - EYE_RADIUS),
              top: share(eye.y - EYE_RADIUS),
              width: share(EYE_RADIUS * 2),
              height: share(EYE_RADIUS * 2),
            }}
          />
        ))}
      </span>
    </span>
  );
}
