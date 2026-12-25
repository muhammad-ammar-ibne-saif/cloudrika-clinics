"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import { answerLabels, checks, scoreAnswers, type Answer } from "@/lib/diagnostic";
import CheckResult from "./CheckResult";
import { freshStart, type Progress } from "./checkProgress";

const choices = Object.entries(answerLabels) as [Answer, string][];

type Props = { progress: Progress; onChange: (next: Progress) => void; onAudit: () => void };

export default function CheckSteps({ progress: { step, answers }, onChange, onAudit }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const check = checks[step];
  const chosen = check ? answers[check.id] : undefined;

  const go = (next: Progress) => {
    onChange(next);
    panel.current?.focus({ preventScroll: true });
  };

  return (
    <div ref={panel} tabIndex={-1} role="group" aria-label="Clinic self-check" className="outline-none">
      {check ? (
        <>
          <div className="flex items-baseline justify-between gap-4 pr-14 text-base">
            <p className="font-medium text-curing-deep">{check.area}</p>
            <p className="tabular-nums text-mute">
              Question {step + 1} of {checks.length}
            </p>
          </div>
          <div aria-hidden="true" className="mt-5 h-2 overflow-hidden rounded-full bg-sky">
            <div
              className="h-full origin-left rounded-full bg-curing transition-transform duration-500 ease-out"
              style={{ transform: `scaleX(${(step + 1) / checks.length})` }}
            />
          </div>
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={check.id}
                initial={{ opacity: 0, x: 48 }}
                animate={{ opacity: 1, x: 0, transition: { duration: 0.35 } }}
                exit={{ opacity: 0, x: -48, transition: { duration: 0.15 } }}
                className="px-1 pb-1 pt-8"
              >
                <h3 aria-live="polite" className="text-[clamp(1.375rem,1.1rem+1.2vw,2rem)] font-semibold leading-tight tracking-[-0.02em] sm:min-h-[7.5rem]">
                  {check.question}
                </h3>
                <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
                  {choices.map(([answer, label]) => (
                    <button
                      key={answer}
                      type="button"
                      aria-pressed={chosen === answer}
                      onClick={() => go({ step: step + 1, answers: { ...answers, [check.id]: answer } })}
                      className={`h-14 rounded-2xl border text-base font-semibold transition active:scale-[0.98] ${
                        chosen === answer ? "border-curing bg-curing text-white" : "border-curing/50 bg-white hover:border-curing hover:bg-sky"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </m.div>
            </AnimatePresence>
          </div>
          <div className="mt-4 flex justify-between">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => go({ step: step - 1, answers })}
              className="h-11 px-1 text-base font-medium underline underline-offset-4 disabled:invisible"
            >
              Back
            </button>
            <button
              type="button"
              disabled={!chosen}
              onClick={() => go({ step: step + 1, answers })}
              className="h-11 px-1 text-base font-medium underline underline-offset-4 disabled:invisible"
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <CheckResult
          result={scoreAnswers(answers)}
          onReview={() => go({ step: 0, answers })}
          onRestart={() => go(freshStart)}
          onAudit={onAudit}
        />
      )}
    </div>
  );
}
