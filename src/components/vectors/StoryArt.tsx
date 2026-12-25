const frame = "h-36 w-36 sm:h-44 sm:w-44";
const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Message() {
  return (
    <svg viewBox="0 0 160 160" className={frame} aria-hidden="true">
      <rect x="40" y="10" width="80" height="140" rx="16" className="fill-white stroke-curing" strokeWidth="5" />
      <rect x="54" y="36" width="40" height="16" rx="8" className="fill-sky-deep" />
      <rect x="54" y="60" width="52" height="16" rx="8" className="fill-sky-deep" />
      <g className="anim art-float">
        <path d="M78 78h62a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-40l-14 14v-14h-8a10 10 0 0 1-10-10V88a10 10 0 0 1 10-10z" className="fill-curing" />
        <path d="M84 95h48M84 108h30" className="stroke-white" strokeWidth="5" {...line} />
      </g>
    </svg>
  );
}

function Answer() {
  return (
    <svg viewBox="0 0 160 160" className={frame} aria-hidden="true">
      <path d="M26 22h84a14 14 0 0 1 14 14v32a14 14 0 0 1-14 14H58L38 100V82H26a14 14 0 0 1-14-14V36a14 14 0 0 1 14-14z" className="fill-sky-deep" />
      <path d="M32 44h60M32 60h36" className="stroke-white" strokeWidth="6" {...line} />
      <path d="M52 74h82a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14h-12v18l-20-18H52a14 14 0 0 1-14-14V88a14 14 0 0 1 14-14z" className="fill-curing" />
      <g className="fill-white">
        <circle cx="72" cy="102" r="6" className="anim art-dot" />
        <circle cx="93" cy="102" r="6" className="anim art-dot [animation-delay:.18s]" />
        <circle cx="114" cy="102" r="6" className="anim art-dot [animation-delay:.36s]" />
      </g>
    </svg>
  );
}

function Book() {
  return (
    <svg viewBox="0 0 160 160" className={frame} aria-hidden="true">
      <rect x="16" y="26" width="128" height="118" rx="18" className="fill-white stroke-curing" strokeWidth="5" />
      <path d="M18.5 44a15.5 15.5 0 0 1 15.5-15.5h92A15.5 15.5 0 0 1 141.5 44v14h-123z" className="fill-curing" />
      <path d="M48 16v22M112 16v22" className="stroke-curing-deep" strokeWidth="7" {...line} />
      <g className="fill-sky">
        <rect x="32" y="70" width="26" height="22" rx="6" />
        <rect x="102" y="70" width="26" height="22" rx="6" />
        <rect x="32" y="104" width="26" height="22" rx="6" />
        <rect x="67" y="104" width="26" height="22" rx="6" />
      </g>
      <g className="anim art-pulse">
        <rect x="62" y="65" width="36" height="32" rx="9" className="fill-gingiva" />
        <path d="M71 81l7 7 12-14" className="stroke-ink" strokeWidth="4.5" {...line} />
      </g>
    </svg>
  );
}

function Remind() {
  return (
    <svg viewBox="0 0 160 160" className={frame} aria-hidden="true">
      <circle cx="80" cy="80" r="66" className="fill-sky" />
      <g className="anim art-ring">
        <path d="M80 34a30 30 0 0 1 30 30c0 26 10 32 10 40H40c0-8 10-14 10-40a30 30 0 0 1 30-30z" className="fill-curing" />
        <path d="M80 34v-9" className="stroke-curing" strokeWidth="8" {...line} />
        <path d="M68 112a12 12 0 0 0 24 0" className="fill-curing-deep" />
      </g>
      <path d="M126 44a50 50 0 0 1 8 24M34 44a50 50 0 0 0-8 24" className="anim art-blink stroke-curing" strokeWidth="5" {...line} />
    </svg>
  );
}

export const storyArt = { message: Message, answer: Answer, book: Book, remind: Remind } as const;
