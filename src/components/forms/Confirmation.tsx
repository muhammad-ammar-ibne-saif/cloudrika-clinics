import ButtonLink from "@/components/ui/ButtonLink";
import StatusPanel from "@/components/ui/StatusPanel";
import SuccessMark from "@/components/ui/SuccessMark";
import { calendarHref } from "@/lib/ics";
import type { BookingSummary } from "@/lib/types";

type Props = { booking: BookingSummary; when: string };

export default function Confirmation({ booking, when }: Props) {
  return (
    <StatusPanel className="mx-auto max-w-xl rounded-3xl border-2 border-sky-deep bg-white p-8 text-center sm:p-12">
      <SuccessMark booked className="mx-auto" />
      <h2 className="mt-6 text-3xl font-semibold tracking-tight">You are booked, {booking.name}.</h2>
      <p className="mt-3 text-lg font-medium">{when}</p>
      <p className="mt-3 text-base leading-relaxed text-mute">
        {booking.emailed
          ? "We have emailed you these details."
          : "Add the call to your calendar now. We will email you how to join before it starts."}{" "}
        Your reference is {booking.ref}.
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
    </StatusPanel>
  );
}
