import { diaryHours, diaryPosition, enquiries, hourLabel, isClosed, type Hours } from "@/lib/hours";

const marks = diaryHours.filter((_, index) => index % 6 === 0);

export default function DiaryStrip({ hours }: { hours: Hours }) {
  const night = enquiries.filter((enquiry) => isClosed(enquiry.at, hours));
  const booked = night.filter((enquiry) => enquiry.booked).length;

  return (
    <figure className="mt-7 lg:hidden">
      <div aria-hidden="true" className="relative">
        <ol className="flex h-14 overflow-hidden rounded-md ring-1 ring-white/30">
          {diaryHours.map((hour) => (
            <li
              key={hour}
              className={`flex-1 border-l transition-colors duration-500 first:border-l-0 ${
                isClosed(hour, hours) ? "border-white/15 bg-ink" : "border-shade bg-porcelain"
              }`}
            />
          ))}
        </ol>
        {enquiries.map((enquiry) => {
          const closed = isClosed(enquiry.at, hours);
          return (
            <span
              key={enquiry.at}
              style={{ left: `${diaryPosition(enquiry.at) * 100}%` }}
              className={`absolute top-3 h-8 w-2 rounded-sm transition-colors duration-500 ${
                closed && enquiry.booked ? "bg-gingiva" : closed ? "bg-curing" : "bg-mute"
              }`}
            />
          );
        })}
        <ol className="mt-1.5 grid grid-cols-4 text-[13px] tabular-nums text-white/75">
          {marks.map((hour) => (
            <li key={hour}>{hourLabel(hour)}</li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-white/80">
        A sample night: {night.length} messages while closed, {booked} booked
        {night.length > booked ? `, ${night.length - booked} passed to your team` : ""}.
      </figcaption>
    </figure>
  );
}
