import Live from "@/motion/Live";

const ARC = "M40 170a120 120 0 0 1 240 0";

export default function Gauge({ score }: { score: number | null }) {
  return (
    <Live className="mx-auto w-full max-w-sm">
      <svg viewBox="0 0 320 200" role="img" aria-label={score === null ? "Score dial, not started" : `Your score is ${score} out of 100`} className="w-full">
        <path d={ARC} fill="none" className="stroke-sky-deep" strokeWidth="26" strokeLinecap="round" />
        <path
          d={ARC}
          fill="none"
          pathLength={100}
          strokeDasharray="100"
          style={score === null ? undefined : { strokeDashoffset: 100 - score, transition: "stroke-dashoffset 1s" }}
          className={score === null ? "anim art-gauge stroke-curing" : "stroke-curing"}
          strokeWidth="26"
          strokeLinecap="round"
          opacity={score === 0 ? 0 : 1}
        />
        <g
          className={score === null ? "art-needle anim" : "transition-transform duration-1000"}
          style={{ transformBox: "view-box", transformOrigin: "160px 170px", ...(score === null ? {} : { transform: `rotate(${score * 1.8 - 90}deg)` }) }}
        >
          <path d="M160 170V84" className="stroke-ink" strokeWidth="8" strokeLinecap="round" />
        </g>
        <circle cx="160" cy="170" r="15" className="fill-ink" />
      </svg>
    </Live>
  );
}
