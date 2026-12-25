import { MOON_PATH, TOOTH_CENTRED, TOOTH_IN_LOGO, TOOTH_PATH } from "@/lib/logo";

type Props = {
  size?: number;
  tone?: "onLight" | "onDark" | "mono";
  motion?: "still" | "loading" | "arrive";
  className?: string;
};

const colours = {
  onLight: { moon: "fill-curing", tooth: "fill-ink" },
  onDark: { moon: "fill-curing", tooth: "fill-white" },
  mono: { moon: "fill-current", tooth: "fill-current" },
} as const;

const motions = {
  still: { moon: "group-hover/logo:animate-orbit-once", tooth: "" },
  loading: { moon: "animate-orbit", tooth: "animate-breathe" },
  arrive: { moon: "animate-orbit-once", tooth: "animate-pop" },
} as const;

export default function LogoMark({ size = 32, tone = "onLight", motion = "still", className = "" }: Props) {
  const colour = colours[tone];
  const move = motions[motion];

  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={MOON_PATH} className={`origin-center ${colour.moon} ${move.moon}`} />
      <g className={`origin-center [transform-box:fill-box] ${move.tooth}`}>
        <path
          d={TOOTH_PATH}
          transform={motion === "still" ? TOOTH_IN_LOGO : TOOTH_CENTRED}
          className={colour.tooth}
        />
      </g>
    </svg>
  );
}
