import type { Answers } from "@/lib/diagnostic";

export type Progress = { step: number; answers: Answers };

export const freshStart: Progress = { step: 0, answers: {} };
