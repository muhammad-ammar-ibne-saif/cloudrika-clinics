"use client";

import { useRef, useState, type ReactNode } from "react";
import LogoMark from "@/components/ui/LogoMark";
import { demoDay, demoQuestions } from "@/lib/content";

type Progress = { question?: string; slot?: string };

const choice =
  "min-h-11 rounded-md border border-white/60 px-4 py-2 text-left text-base font-medium transition hover:border-white hover:bg-white hover:text-ink";

function Bubble({ from, late = false, children }: { from: "patient" | "assistant"; late?: boolean; children: ReactNode }) {
  return (
    <div className={`relative flex max-w-[88%] items-end gap-2 ${from === "patient" ? "self-end" : "self-start"}`}>
      {from === "assistant" ? <LogoMark size={28} tone="onDark" className="mb-1" /> : null}
      {late ? (
        <span aria-hidden="true" className="absolute bottom-0 left-9 flex h-11 w-14 animate-typing items-center justify-center rounded-md bg-curing">
          <LogoMark size={26} tone="mono" motion="loading" />
        </span>
      ) : null}
      <p
        style={late ? { animationDelay: "1100ms" } : undefined}
        className={`animate-rise rounded-md px-4 py-3 text-base leading-snug ${
          from === "patient" ? "bg-white text-ink" : "bg-curing text-white"
        }`}
      >
        <span className="sr-only">{from === "patient" ? "Patient: " : "Assistant: "}</span>
        {children}
      </p>
    </div>
  );
}

export default function FrontDeskDemo() {
  const [progress, setProgress] = useState<Progress>({});
  const chat = useRef<HTMLDivElement>(null);

  const advance = (next: Progress) => {
    setProgress(next);
    chat.current?.focus({ preventScroll: true });
  };

  const question = demoQuestions.find((item) => item.id === progress.question);
  const offering = Boolean(question && !question.handover);
  const finished = Boolean(progress.slot || question?.handover);
  const status = progress.slot
    ? `Booked for Thursday ${progress.slot}. Reception sees it in the morning like any other booking.`
    : question?.handover
      ? "Passed to your team with the whole conversation. No booking was made and no medical advice was given."
      : question
        ? "The assistant found two free times and offered them. Nothing is booked yet."
        : "Quiet so far. Send a message to see what your team would find in the morning.";

  return (
    <div className="grid overflow-hidden rounded-md lg:grid-cols-[1.15fr_1fr]">
      <div className="on-ink flex flex-col bg-ink p-5 text-white sm:p-8">
        <h3 className="text-item font-semibold">You are the patient</h3>
        <p className="mt-1 text-base text-white/80">Marina Smile Clinic, 11:40 pm. The clinic is closed.</p>
        <div
          ref={chat}
          tabIndex={-1}
          role="log"
          aria-label="Sample chat"
          className="mt-6 flex min-h-[21rem] flex-col gap-3 outline-none"
        >
          <Bubble from="assistant">Hello, this is the clinic’s assistant. How can I help?</Bubble>
          {question ? (
            <>
              <Bubble from="patient">{question.ask}</Bubble>
              <Bubble from="assistant" late>
                {question.reply}
              </Bubble>
            </>
          ) : null}
          {progress.slot ? (
            <>
              <Bubble from="patient">Thursday at {progress.slot}, please.</Bubble>
              <Bubble from="assistant" late>
                Booked for Thursday at {progress.slot} with Dr. Rana. I will send a reminder the day before.
              </Bubble>
            </>
          ) : null}
        </div>
        <div className="mt-6 min-h-[10.5rem] border-t border-white/25 pt-5 sm:min-h-[7.5rem]">
          <p className="text-base text-white/80">
            {finished ? "That is the whole conversation." : question ? "Choose a time" : "Choose a message to send"}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {!question
              ? demoQuestions.map((item) => (
                  <button key={item.id} type="button" className={choice} onClick={() => advance({ question: item.id })}>
                    {item.ask}
                  </button>
                ))
              : null}
            {offering && !progress.slot
              ? demoDay
                  .filter((entry) => entry.free)
                  .map((entry) => (
                    <button
                      key={entry.time}
                      type="button"
                      className={choice}
                      onClick={() => advance({ ...progress, slot: entry.time })}
                    >
                      Thursday {entry.time}
                    </button>
                  ))
              : null}
            {finished ? (
              <button type="button" className={choice} onClick={() => advance({})}>
                Try another message
              </button>
            ) : null}
          </div>
        </div>
      </div>
      <div className="flex flex-col bg-white p-5 sm:p-8">
        <h3 className="text-item font-semibold">What your team sees</h3>
        <p className="mt-1 text-base text-mute">Dr. Rana, Thursday, in your booking software</p>
        <ol className="mt-6">
          {demoDay.map((entry) => {
            const booked = progress.slot === entry.time;
            const offered = offering && !progress.slot && entry.free;
            return (
              <li
                key={entry.time}
                className="grid min-h-[3.75rem] grid-cols-[5.5rem_1fr] items-center border-t border-shade last:border-b"
              >
                <span className="text-base tabular-nums text-mute">{entry.time}</span>
                <span
                  className={`rounded px-3 py-2 text-base transition-colors duration-500 ${
                    booked
                      ? "bg-gingiva font-semibold text-ink"
                      : offered
                        ? "bg-curing/10 font-medium text-curing-deep"
                        : entry.free
                          ? "text-mute"
                          : "bg-porcelain text-ink"
                  }`}
                >
                  {booked ? "New booking by the assistant" : offered ? "Free, offered in chat" : entry.free ? "Free" : "Taken"}
                </span>
              </li>
            );
          })}
        </ol>
        <p role="status" className="mt-6 min-h-[4.5rem] text-base leading-relaxed">
          {status}
        </p>
      </div>
    </div>
  );
}
