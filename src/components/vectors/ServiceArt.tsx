import type { OfferId } from "@/lib/content";
import { EYES, EYE_RADIUS, SMILE_PATH, SMILE_WIDTH, TOOTH_PATH } from "@/lib/logo";
import { cn } from "@/lib/utils";
import Live from "@/motion/Live";

const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Site() {
  return (
    <svg viewBox="0 0 360 240" className="h-full w-full">
      <defs>
        <clipPath id="site-screen">
          <rect x="112" y="20" width="136" height="240" rx="18" />
        </clipPath>
      </defs>
      <circle cx="180" cy="140" r="108" className="fill-sky-deep" />
      <rect x="106" y="14" width="148" height="260" rx="24" className="fill-white stroke-curing" strokeWidth="6" />
      <g clipPath="url(#site-screen)">
        <g className="anim art-scroll">
          <rect x="124" y="32" width="112" height="62" rx="10" className="fill-curing" />
          <path transform="translate(168 48) scale(1.05)" d={TOOTH_PATH} className="fill-white" />
          <rect x="124" y="106" width="80" height="10" rx="5" className="fill-ink" />
          <rect x="124" y="124" width="112" height="7" rx="3.5" className="fill-sky-deep" />
          <rect x="124" y="138" width="92" height="7" rx="3.5" className="fill-sky-deep" />
          <rect x="124" y="160" width="52" height="44" rx="9" className="fill-sky" />
          <rect x="184" y="160" width="52" height="44" rx="9" className="fill-sky" />
          <rect x="124" y="216" width="112" height="7" rx="3.5" className="fill-sky-deep" />
          <rect x="124" y="230" width="80" height="7" rx="3.5" className="fill-sky-deep" />
        </g>
        <rect x="112" y="186" width="136" height="60" className="fill-white" />
        <rect x="124" y="194" width="112" height="30" rx="15" className="anim art-press fill-curing" />
        <path d="M160 209h40" className="stroke-white" strokeWidth="5" {...line} />
      </g>
      <g className="anim art-tap">
        <circle cx="222" cy="214" r="15" className="fill-gingiva" />
        <circle cx="222" cy="214" r="7" className="fill-white" />
      </g>
    </svg>
  );
}

function Desk() {
  const channels = [
    { y: 52, icon: <path d="M-9 8l2.5-6.5A9.5 9.5 0 1 1-1.5 8z" /> },
    { y: 120, icon: <><rect x="-9" y="-9" width="18" height="18" rx="5" /><circle r="4" /></> },
    { y: 188, icon: <><circle r="9.5" /><path d="M-9.5 0h19M0-9.5c6 6 6 13 0 19M0-9.5c-6 6-6 13 0 19" /></> },
  ];

  return (
    <svg viewBox="0 0 560 240" className="h-full w-full">
      {channels.map(({ y, icon }, index) => (
        <g key={y}>
          <path d={`M86 ${y}C170 ${y} 170 120 246 120`} className="stroke-sky-deep" strokeWidth="4" {...line} />
          <path
            d={`M86 ${y}C170 ${y} 170 120 246 120`}
            pathLength={100}
            strokeDasharray="8 92"
            style={{ animationDelay: `${index * -0.8}s` }}
            className="anim art-flow stroke-curing"
            strokeWidth="7"
            {...line}
          />
          <circle cx="60" cy={y} r="28" className="fill-white stroke-curing" strokeWidth="4" />
          <g transform={`translate(60 ${y}) scale(1.25)`} className="stroke-curing" strokeWidth="2.2" {...line}>
            {icon}
          </g>
        </g>
      ))}
      <path d="M314 120h116" className="stroke-sky-deep" strokeWidth="4" {...line} />
      <path d="M314 120h116" pathLength={100} strokeDasharray="10 90" className="anim art-flow stroke-gingiva" strokeWidth="8" {...line} />
      <circle cx="280" cy="120" r="58" className="fill-white" />
      <g className="anim art-smile">
        <g transform="translate(280 120) scale(1.6) translate(-32 -32)">
          <path d={SMILE_PATH} strokeWidth={SMILE_WIDTH} className="stroke-curing" fill="none" strokeLinecap="round" />
          {EYES.map((eye) => (
            <circle key={eye.y} cx={eye.x} cy={eye.y} r={EYE_RADIUS} className="fill-ink" />
          ))}
        </g>
      </g>
      <rect x="430" y="58" width="112" height="124" rx="18" className="fill-white stroke-curing" strokeWidth="5" />
      <path d="M432.5 78a17.5 17.5 0 0 1 17.5-17.5h72a17.5 17.5 0 0 1 17.5 17.5v10h-107z" className="fill-curing" />
      <g className="fill-sky">
        <rect x="446" y="102" width="80" height="16" rx="5" />
        <rect x="446" y="152" width="60" height="16" rx="5" />
      </g>
      <rect x="446" y="127" width="80" height="16" rx="5" className="anim art-fill fill-gingiva" />
    </svg>
  );
}

function Growth() {
  return (
    <svg viewBox="0 0 360 240" className="h-full w-full">
      <path d="M40 204h280" className="stroke-sky-deep" strokeWidth="5" {...line} />
      {[52, 84, 74, 118, 148].map((height, index) => (
        <rect
          key={index}
          x={54 + index * 54}
          y={204 - height}
          width="34"
          height={height}
          rx="8"
          style={{ animationDelay: `${index * 0.12}s` }}
          className={cn("anim art-bar", index === 4 ? "fill-curing" : "fill-sky-deep")}
        />
      ))}
      <path d="M71 136L125 104l54 10 54-46 54-32" pathLength={1} strokeDasharray={1} className="anim art-draw stroke-curing-deep" strokeWidth="6" {...line} />
      <g className="anim art-land">
        <circle cx="287" cy="36" r="17" className="fill-gingiva" />
        <path d="M280 36l5.5 5.5 9.5-11" className="stroke-ink" strokeWidth="3.5" {...line} />
      </g>
    </svg>
  );
}

const art: Record<OfferId, () => React.JSX.Element> = { site: Site, reception: Desk, growth: Growth };

export default function ServiceArt({ id, className }: { id: OfferId; className?: string }) {
  const Art = art[id];
  return (
    <Live className={className}>
      <div aria-hidden="true" className="h-full">
        <Art />
      </div>
    </Live>
  );
}
