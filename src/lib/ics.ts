import type { BookingSummary } from "./types";

const stamp = (iso: string): string => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export const calendarHref = ({ ref, startIso, endIso }: BookingSummary): string => {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Cloudrika//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${ref}@cloudrika.com`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(startIso)}`,
    `DTEND:${stamp(endIso)}`,
    "SUMMARY:Free clinic audit call with Cloudrika",
    `DESCRIPTION:Booking reference ${ref}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
};
