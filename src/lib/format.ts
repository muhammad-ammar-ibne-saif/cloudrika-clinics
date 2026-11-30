import { parseKey, type MonthRef } from "./calendar";
import { SLOT_MS } from "./slots";

export const TIMEZONES = [
  { id: "Asia/Dubai", label: "Dubai" },
  { id: "Europe/London", label: "London" },
  { id: "Asia/Karachi", label: "Lahore" },
] as const;

export type TimezoneId = (typeof TIMEZONES)[number]["id"];

const formatters = new Map<string, Intl.DateTimeFormat>();

const formatter = (options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat => {
  const id = JSON.stringify(options);
  const cached = formatters.get(id);
  if (cached) return cached;
  const created = new Intl.DateTimeFormat("en-GB", options);
  formatters.set(id, created);
  return created;
};

export const slotDate = (index: number): Date => new Date(index * SLOT_MS);

export const slotDateKey = (index: number, timeZone: string): string => {
  const parts = formatter({
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(slotDate(index));
  const pick = (type: string): string => parts.find((part) => part.type === type)?.value ?? "";
  return `${pick("year")}-${pick("month")}-${pick("day")}`;
};

export const slotTime = (index: number, timeZone: string): string =>
  formatter({ timeZone, hour: "numeric", minute: "2-digit", hour12: true }).format(slotDate(index));

export const keyLabel = (key: string): string => {
  const { year, month, day } = parseKey(key);
  return formatter({ timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(
    new Date(Date.UTC(year, month, day)),
  );
};

export const monthLabel = ({ year, month }: MonthRef): string =>
  formatter({ timeZone: "UTC", month: "long", year: "numeric" }).format(
    new Date(Date.UTC(year, month, 1)),
  );

export const groupByDate = (
  slots: readonly number[],
  timeZone: string,
): Map<string, number[]> => {
  const grouped = new Map<string, number[]>();
  for (const slot of slots) {
    const key = slotDateKey(slot, timeZone);
    const list = grouped.get(key);
    if (list) list.push(slot);
    else grouped.set(key, [slot]);
  }
  return grouped;
};
