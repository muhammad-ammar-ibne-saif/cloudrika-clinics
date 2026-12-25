import LogoMark from "./LogoMark";

export default function SuccessMark({ booked = false, className = "" }: { booked?: boolean; className?: string }) {
  return (
    <div className={`relative h-20 w-20 ${className}`}>
      <LogoMark size={80} motion="arrive" />
      <svg viewBox="0 0 32 32" className="absolute -bottom-1 -right-1 h-9 w-9 animate-pop [animation-delay:700ms]" aria-hidden="true">
        <circle cx="16" cy="16" r="14.5" className={`stroke-white ${booked ? "fill-gingiva" : "fill-ink"}`} strokeWidth="3" />
        <path
          d="M10 16.5l4.2 4.2 8-9"
          fill="none"
          className={booked ? "stroke-ink" : "stroke-white"}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
        />
      </svg>
    </div>
  );
}
