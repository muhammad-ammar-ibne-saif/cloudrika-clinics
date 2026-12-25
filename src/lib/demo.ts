export type DemoQuestion = {
  id: string;
  topic: string;
  ask: string;
  reply: string;
  qualify: readonly string[] | null;
};

export const demoQuestions: readonly DemoQuestion[] = [
  {
    id: "implant",
    topic: "Dental implant",
    ask: "How much does an implant cost?",
    reply:
      "The price depends on a scan, so the clinic starts with a free consultation. Is the missing tooth at the front or the back?",
    qualify: ["At the front", "At the back", "More than one tooth"],
  },
  {
    id: "laser",
    topic: "Laser hair removal",
    ask: "How many laser sessions will I need?",
    reply:
      "That differs from person to person, so the clinic plans it with you at a consultation. Have you had laser treatment before?",
    qualify: ["I have had it before", "This is my first time"],
  },
  {
    id: "painkillers",
    topic: "Clinical question",
    ask: "Can I take painkillers before my visit?",
    reply:
      "That is a question for the clinical team, so I have passed it to them with this conversation. They will reply when the clinic opens.",
    qualify: null,
  },
];

export const demoDay = [
  { time: "9:00 am", free: false },
  { time: "10:30 am", free: true },
  { time: "11:30 am", free: false },
  { time: "2:00 pm", free: true },
  { time: "3:30 pm", free: false },
] as const;
