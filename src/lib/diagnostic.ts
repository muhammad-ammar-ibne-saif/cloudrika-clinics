import type { OfferId } from "./content";

export type Answer = "yes" | "no" | "unsure";
export type Answers = Readonly<Record<string, Answer>>;
export type Area = "Website" | "Patient response" | "Follow-up" | "Local visibility";
export type Check = { id: string; area: Area; question: string; action: string; fix: OfferId };

export const answerLabels: Readonly<Record<Answer, string>> = { yes: "Yes", no: "No", unsure: "Not sure" };

export const checks: readonly Check[] = [
  {
    id: "book",
    area: "Website",
    question: "Can a patient book a consultation from your website on their phone?",
    action: "Put a booking button on every page, then test it on your own phone.",
    fix: "site",
  },
  {
    id: "pages",
    area: "Website",
    question: "Does each of your main treatments have its own page?",
    action: "Give each main treatment its own page that opens with the question patients ask first.",
    fix: "site",
  },
  {
    id: "daytime",
    area: "Patient response",
    question: "On a working day, does every WhatsApp and Instagram message get a reply within an hour?",
    action: "Give one named person on each shift the job of answering messages.",
    fix: "reception",
  },
  {
    id: "evening",
    area: "Patient response",
    question: "Does a message sent after closing get a useful answer that evening?",
    action: "Set an evening reply that says when you will answer and links to booking.",
    fix: "reception",
  },
  {
    id: "remind",
    area: "Follow-up",
    question: "Does every booked patient get a reminder the day before?",
    action: "Check whether your booking software can send reminders, and turn them on.",
    fix: "reception",
  },
  {
    id: "quiet",
    area: "Follow-up",
    question: "Does someone follow up when a patient goes quiet or misses a visit?",
    action: "Choose one person to contact missed and quiet patients every week.",
    fix: "reception",
  },
  {
    id: "listing",
    area: "Local visibility",
    question: "Is your Google listing up to date, with opening hours, treatments and a booking link?",
    action: "Update the hours and treatments on your Google listing and add a booking link.",
    fix: "growth",
  },
  {
    id: "found",
    area: "Local visibility",
    question: "Does your clinic show up when you search for your main treatment in your area?",
    action: "Write one useful page about your main treatment in your area and link it from your Google listing.",
    fix: "growth",
  },
];

const MAX_ACTIONS = 3;
const fixOrder: readonly OfferId[] = ["site", "reception", "growth"];
const areaOrder: readonly Area[] = [...new Set(checks.map((check) => check.area))];

const percent = (part: number, total: number): number => Math.round((part / total) * 100);

export const scoreAnswers = (answers: Answers) => {
  const inPlace = checks.filter((check) => answers[check.id] === "yes");
  const gaps = checks.filter((check) => answers[check.id] && answers[check.id] !== "yes");

  const areas = areaOrder.map((area) => {
    const total = checks.filter((check) => check.area === area).length;
    const done = inPlace.filter((check) => check.area === area).length;
    return { area, done, total, score: percent(done, total) };
  });

  const weakest = areas.reduce((lowest, item) => (item.score < lowest.score ? item : lowest));
  const actions = [...gaps]
    .sort((a, b) => Number(b.area === weakest.area) - Number(a.area === weakest.area))
    .slice(0, MAX_ACTIONS)
    .map((check) => check.action);

  return {
    complete: checks.every((check) => answers[check.id]),
    overall: percent(inPlace.length, checks.length),
    inPlace: inPlace.length,
    areas,
    weakest: gaps.length > 0 ? weakest.area : null,
    actions,
    startWith: fixOrder.find((fix) => gaps.some((gap) => gap.fix === fix)) ?? "growth",
  };
};

export const encodeAnswers = (answers: Answers): string =>
  checks
    .filter((check) => answers[check.id])
    .map((check) => `${check.id}:${answers[check.id]}`)
    .join(",");

export const cleanAnswers = (raw: string): Answers => {
  const entries = raw.split(",").map((pair) => pair.split(":"));
  return Object.fromEntries(
    entries.filter(
      (entry): entry is [string, Answer] =>
        checks.some((check) => check.id === entry[0]) && Object.hasOwn(answerLabels, entry[1] ?? ""),
    ),
  );
};
