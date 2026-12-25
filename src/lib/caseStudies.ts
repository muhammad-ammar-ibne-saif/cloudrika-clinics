export type CaseStudy = {
  clinic: string;
  context: string;
  problem: string;
  solution: string;
  implementation: string;
  outcomes: readonly { measure: string; before: string; after: string }[];
  quote?: { text: string; name: string; role: string };
};

export const caseStudies: readonly CaseStudy[] = [];
