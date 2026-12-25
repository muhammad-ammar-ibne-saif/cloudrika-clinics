import LogoMark from "@/components/ui/LogoMark";
import { diaryHours, diaryPosition, enquiries, hourLabel, isClosed, timeLabel, type Hours } from "@/lib/hours";

const SWEEP_MS = 4000;

export default function DiaryColumn({ hours }: { hours: Hours }) {
  return (
    <figure className="hidden lg:flex lg:flex-col">
      <figcaption className="flex justify-between border-l border-white/20 px-5 py-3 text-sm text-white/75">
        <span>A sample day, noon to noon</span>
        <span>Fictional messages</span>
      </figcaption>
      <div className="relative min-h-[42rem] flex-1 overflow-hidden">
        <ol aria-hidden="true" className="grid h-full grid-rows-[repeat(24,minmax(0,1fr))]">
          {diaryHours.map((hour) => (
            <li
              key={hour}
              className={`border-l border-t pl-5 text-[13px] leading-6 tabular-nums transition-colors duration-500 ${
                isClosed(hour, hours)
                  ? "border-white/20 bg-ink text-white/70"
                  : "border-shade bg-porcelain text-mute"
              }`}
            >
              {hourLabel(hour)}
            </li>
          ))}
        </ol>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 animate-sweep motion-reduce:hidden">
          <div className="h-0.5 bg-curing-light" />
          <span className="absolute left-[4.25rem] top-0 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink ring-2 ring-curing-light">
            <LogoMark size={24} tone="onDark" motion="loading" />
          </span>
        </div>
        <ol aria-label="Sample messages" className="absolute inset-y-0 left-24 right-5 xl:right-10">
          {enquiries.map((enquiry) => {
            const closed = isClosed(enquiry.at, hours);
            const position = diaryPosition(enquiry.at);
            return (
              <li
                key={enquiry.at}
                className="absolute inset-x-0"
                style={{ top: `${position * 100}%` }}
              >
                <div
                  style={{ animationDelay: `${position * SWEEP_MS}ms` }}
                  className={`flex animate-arrive items-center justify-between gap-3 rounded-md py-1.5 pl-3.5 pr-1.5 text-sm leading-snug transition-colors duration-500 ${
                    closed ? "bg-curing text-white" : "bg-white text-ink ring-1 ring-shade"
                  }`}
                >
                  <p>
                    <span className="block text-[13px]">
                      {timeLabel(enquiry.at)}, {enquiry.channel}
                    </span>
                    <span className="font-medium">{enquiry.text}</span>
                  </p>
                  <p
                    className={`shrink-0 rounded px-2.5 py-1.5 text-[13px] font-medium ${
                      closed && enquiry.booked ? "bg-gingiva text-ink" : closed ? "text-white" : "text-mute"
                    }`}
                  >
                    {closed ? enquiry.outcome : "Your team replies"}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </figure>
  );
}
