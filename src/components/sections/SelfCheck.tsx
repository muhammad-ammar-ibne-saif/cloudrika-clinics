"use client";

import { useState } from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { AUDIT_FORM_ID, checks, offers } from "@/lib/content";

type Answer = "Yes" | "No" | "Not sure";

const choices: readonly Answer[] = ["Yes", "No", "Not sure"];

export default function SelfCheck() {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});

  const answered = Object.keys(answers).length;
  const complete = answered === checks.length;
  const leaks = checks.filter((check) => answers[check.id] && answers[check.id] !== "Yes");
  const first = offers.find((offer) => leaks.some((leak) => leak.fix === offer.id));
  const start = first ?? offers[offers.length - 1];
  const areas = [...new Set(checks.map((check) => check.area))].map((area) => {
    const inArea = checks.filter((check) => check.area === area);
    const inPlace = inArea.filter((check) => answers[check.id] === "Yes").length;
    return { area, inPlace, total: inArea.length };
  });

  return (
    <section id="check" className="on-ink scroll-mt-16 border-t border-white/20 bg-ink py-16 text-white sm:py-24">
      <Container>
        <h2 className="max-w-3xl text-section font-semibold">Find where your clinic loses enquiries.</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
          Five questions, about a minute. Answer as a patient would find it today and we will tell you what
          to fix first.
        </p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <div>
            {checks.map((check) => (
              <fieldset key={check.id} className="border-t border-white/20 py-5 last:border-b">
                <legend className="float-left mb-3 w-full text-lg font-medium leading-snug sm:mb-0 sm:w-[calc(100%-17rem)] sm:pr-6">
                  {check.question}
                </legend>
                <div className="clear-left flex gap-2 sm:float-right sm:clear-none">
                  {choices.map((choice) => (
                    <label key={choice} className="relative cursor-pointer">
                      <input
                        type="radio"
                        name={`check-${check.id}`}
                        value={choice}
                        checked={answers[check.id] === choice}
                        onChange={() => setAnswers({ ...answers, [check.id]: choice })}
                        className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
                      />
                      <span className="flex h-11 items-center rounded-md border border-white/50 px-4 text-base transition hover:border-white peer-checked:border-white peer-checked:bg-white peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-curing-light">
                        {choice}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <div aria-live="polite" className="lg:sticky lg:top-24 lg:self-start">
            {complete ? (
              <div className="animate-rise rounded-md bg-porcelain p-6 text-ink sm:p-8">
                <h3 className="text-item font-semibold">
                  {first ? `Start here: ${start.name}.` : "No clear leak in your answers."}
                </h3>
                <dl className="mt-5 text-base">
                  {areas.map(({ area, inPlace, total }) => (
                    <div key={area} className="flex items-center justify-between gap-4 border-t border-ink/20 py-2.5">
                      <dt>{area}</dt>
                      <dd className="flex items-center gap-3 font-medium tabular-nums">
                        {inPlace} of {total} in place
                        <span aria-hidden="true" className="flex w-9 justify-end gap-1">
                          {Array.from({ length: total }, (_, index) => (
                            <span
                              key={index}
                              className={`h-4 w-4 rounded-sm border border-ink ${index < inPlace ? "bg-ink" : ""}`}
                            />
                          ))}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
                {first ? (
                  <>
                    <p className="mt-5 text-base font-semibold">
                      {leaks.length === 1 ? "Fix this first, with or without us" : "Fix these first, with or without us"}
                    </p>
                    <ol className="mt-2 list-decimal space-y-2 pl-5 text-base leading-relaxed">
                      {leaks.slice(0, 3).map((leak) => (
                        <li key={leak.id}>{leak.action}</li>
                      ))}
                    </ol>
                  </>
                ) : null}
                <p className="mt-4 text-base leading-relaxed text-mute">
                  {first
                    ? "The free audit checks these on your real website and listing, and finds what five questions cannot."
                    : "If your diary still has room, patient growth is the step to look at. The audit checks the parts you cannot see from inside."}
                </p>
                <ButtonLink href="/#audit" className="mt-6 w-full sm:w-auto">
                  Get a free audit
                </ButtonLink>
              </div>
            ) : (
              <div className="rounded-md border border-dashed border-white/40 p-6 sm:p-8">
                <p className="font-display text-item font-medium">
                  {answered === 0 ? "Your result appears here." : `${checks.length - answered} left to answer.`}
                </p>
                <p className="mt-3 text-base leading-relaxed text-white/80">
                  We start with the website, then the front desk, then growth. Bringing in more patients only
                  helps once the first two work.
                </p>
              </div>
            )}
          </div>
        </div>
        <input type="hidden" form={AUDIT_FORM_ID} name="startWith" value={complete ? start.id : ""} />
      </Container>
    </section>
  );
}
