export type Hours = { open: number; close: number; days: number };

export type Enquiry = {
  at: number;
  channel: string;
  text: string;
  outcome: string;
  booked: boolean;
};

export const DAY_START = 12;
export const WEEK_HOURS = 168;

export const defaultHours: Hours = { open: 9, close: 18, days: 5 };

export const openOptions: readonly number[] = [7, 8, 9, 10, 11];
export const closeOptions: readonly number[] = [15, 16, 17, 18, 19, 20, 21, 22];
export const dayOptions: readonly number[] = [4, 5, 6, 7];

export const diaryHours: readonly number[] = Array.from({ length: 24 }, (_, index) => (DAY_START + index) % 24);

export const enquiries: readonly Enquiry[] = [
  { at: 14.5, channel: "WhatsApp", text: "Is there parking nearby?", outcome: "", booked: false },
  { at: 19.1, channel: "Instagram", text: "How much is an implant?", outcome: "Booked, Thu 10:30 am", booked: true },
  { at: 21.5, channel: "WhatsApp", text: "Do you fit aligners?", outcome: "Booked, Fri 4:00 pm", booked: true },
  { at: 23.8, channel: "WhatsApp", text: "Can I take painkillers first?", outcome: "Passed to your team", booked: false },
  { at: 6.3, channel: "Website", text: "Any veneer consultations?", outcome: "Booked, Thu 2:00 pm", booked: true },
];

const closingWords: Record<number, string> = {
  15: "three",
  16: "four",
  17: "five",
  18: "six",
  19: "seven",
  20: "eight",
  21: "nine",
  22: "ten",
};

export const closingWord = (hour: number): string => closingWords[hour] ?? hourLabel(hour);

export const isClosed = (time: number, { open, close }: Hours): boolean => time < open || time >= close;

export const closedHours = ({ open, close, days }: Hours): number => WEEK_HOURS - (close - open) * days;

export const diaryPosition = (time: number): number => ((time - DAY_START + 24) % 24) / 24;

export const hourLabel = (hour: number): string => `${hour % 12 || 12} ${hour < 12 ? "am" : "pm"}`;

export const timeLabel = (time: number): string => {
  const hour = Math.floor(time);
  const minutes = Math.round((time - hour) * 60);
  return `${hour % 12 || 12}:${String(minutes).padStart(2, "0")} ${hour < 12 ? "am" : "pm"}`;
};
