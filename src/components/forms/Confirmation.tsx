import ButtonLink from "@/components/ui/ButtonLink";
import { calendarHref } from "@/lib/ics";
import type { BookingSummary } from "@/lib/types";

type Props = { booking: BookingSummary; when: string };

export default function Confirmation({ booking, when }: Props) {
  return (
    <div role="status" className="mx-auto max-w-xl rounded-[2rem] bg-white p-8 text-center sm:p-12">
      <svg viewBox="0 0 48 48" className="mx-auto h-16 w-16 animate-pop" aria-hidden="true">
        <circle cx="24" cy="24" r="22" className="fill-curing" />
        <path
          d="M14 25l7 7 13-15"
          fill="none"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          className="animate-tick"
          style={{ animationDelay: "250ms" }}
        />
      </svg>
      <h2 className="mt-6 text-3xl font-semibold tracking-tight">You are booked, {booking.name}.</h2>
      <p className="mt-3 text-lg font-medium">{when}</p>
      <p className="mt-3 text-base leading-relaxed text-mute">
        We will confirm by email and WhatsApp before the call. Your reference is {booking.ref}.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <a
          href={calendarHref(booking)}
          download="cloudrika-audit-call.ics"
          className="inline-flex h-12 items-center justify-center rounded-full bg-curing px-6 text-base font-medium text-white transition hover:bg-curing-deep"
        >
          Add to calendar
        </a>
        <ButtonLink href="/" variant="outline">
          Back to the home page
        </ButtonLink>
      </div>
    </div>
  );
}
