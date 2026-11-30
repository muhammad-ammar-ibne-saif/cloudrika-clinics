const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;
const PKT_OFFSET_MS = 5 * HOUR_MS;

export const SLOT_MS = 30 * 60_000;
export const OPEN_HOUR = 13;
export const SLOTS_PER_DAY = 16;
export const MIN_NOTICE_HOURS = 12;
export const HORIZON_DAYS = 42;

const dayStart = (instant: number): number =>
  Math.floor((instant + PKT_OFFSET_MS) / DAY_MS) * DAY_MS - PKT_OFFSET_MS;

const isWeekday = (start: number): boolean => {
  const weekday = new Date(start + PKT_OFFSET_MS).getUTCDay();
  return weekday !== 0 && weekday !== 6;
};

export const openSlotIndexes = (now: Date, taken: ReadonlySet<number>): number[] => {
  const earliest = now.getTime() + MIN_NOTICE_HOURS * HOUR_MS;
  const firstDay = dayStart(earliest);
  const open: number[] = [];

  for (let day = 0; day < HORIZON_DAYS; day += 1) {
    const start = firstDay + day * DAY_MS;
    if (!isWeekday(start)) continue;

    for (let step = 0; step < SLOTS_PER_DAY; step += 1) {
      const slotStart = start + OPEN_HOUR * HOUR_MS + step * SLOT_MS;
      const index = slotStart / SLOT_MS;
      if (slotStart >= earliest && !taken.has(index)) open.push(index);
    }
  }

  return open;
};
