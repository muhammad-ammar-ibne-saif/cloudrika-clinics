export type MonthRef = { year: number; month: number };
export type Cell = { key: string; day: number } | null;

const pad = (value: number): string => String(value).padStart(2, "0");

export const toKey = ({ year, month }: MonthRef, day: number): string =>
  `${year}-${pad(month + 1)}-${pad(day)}`;

export const parseKey = (key: string): MonthRef & { day: number } => {
  const [year = 0, month = 1, day = 1] = key.split("-").map(Number);
  return { year, month: month - 1, day };
};

export const addMonths = ({ year, month }: MonthRef, offset: number): MonthRef => {
  const total = year * 12 + month + offset;
  return { year: Math.floor(total / 12), month: total % 12 };
};

export const monthsBetween = (from: MonthRef, to: MonthRef): number =>
  (to.year - from.year) * 12 + (to.month - from.month);

export const buildMonth = (ref: MonthRef): Cell[] => {
  const lead = (new Date(Date.UTC(ref.year, ref.month, 1)).getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(ref.year, ref.month + 1, 0)).getUTCDate();
  const blanks: Cell[] = Array.from({ length: lead }, () => null);
  const days: Cell[] = Array.from({ length: total }, (_, index) => ({
    key: toKey(ref, index + 1),
    day: index + 1,
  }));
  return [...blanks, ...days];
};
