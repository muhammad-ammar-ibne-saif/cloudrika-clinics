"use client";

import { useRef, useState, type ReactNode } from "react";
import LogoMark from "@/components/ui/LogoMark";
import { demoDay, demoQuestions } from "@/lib/demo";

type Progress = { question?: string; detail?: string; slot?: string; staff?: boolean };

const choice =
  "min-h-11 rounded-md border border-curing/60 bg-white px-4 py-2 text-left text-base font-medium text-curing-deep transition hover:border-curing hover:bg-curing hover:text-white";

const speakers = {
  patient: { label: "Patient: ", side: "self-end", bubble: "bg-white text-ink" },
  assistant: { label: "Assistant: ", side: "self-start", bubble: "bg-curing text-white" },
  staff: { label: "Reception: ", side: "self-start", bubble: "border-2 border-ink bg-white text-ink" },
} as const;

function Bubble({ from, late = false, children }: { from: keyof typeof speakers; late?: boolean; children: ReactNode }) {
  const speaker = speakers[from];

  return (
    <div className={`relative flex max-w-[88%] items-end gap-2 ${speaker.side}`}>
      {from === "assistant" ? <LogoMark size={28} className="mb-1" /> : null}
      {late ? (
        <span aria-hidden="true" className="absolute bottom-0 left-9 flex h-11 w-14 animate-typing items-center justify-center rounded-md bg-curing">
          <LogoMark size={26} tone="mono" motion="loading" />
        </span>
      ) : null}
      <p
        style={late ? { animationDelay: "1100ms" } : undefined}
        className={`animate-rise rounded-md px-4 py-3 text-base leading-snug ${speaker.bubble}`}
      >
        <span className="sr-only">{speaker.label}</span>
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
  const handover = Boolean(question && !question.qualify);
  const offering = Boolean(progress.detail && !progress.slot);
  const settled = Boolean(progress.slot || handover);

  const prompt = progress.staff
    ? "Reception has taken over and the assistant has stopped."
    : settled
      ? "The conversation is waiting for your team."
      : progress.detail
        ? "Choose an appointment"
        : question
          ? "Answer the assistant"
          : "Choose a message to send";

  const notice = progress.slot
    ? `New booking: Thursday ${progress.slot}. ${question?.topic}. ${progress.detail}.`
    : handover
      ? "A patient asked a clinical question. The assistant gave no advice. Please reply."
      : progress.detail
        ? "Two free times offered. Nothing is booked yet."
        : question
          ? "New enquiry. The assistant is asking what the patient needs."
          : "Quiet so far. Send a message to see what your team would receive.";

  return (
    <div className="grid overflow-hidden rounded-3xl border-2 border-sky-deep lg:grid-cols-[1.15fr_1fr]">
      <div className="flex flex-col bg-sky p-5 sm:p-8">
        <h3 className="text-item font-semibold">You are the patient</h3>
        <p className="mt-1 text-base text-mute">Marina Smile Clinic, 11:40 pm. The clinic is closed.</p>
        <div
          ref={chat}
          tabIndex={-1}
          role="log"
          aria-label="Sample chat"
          className="mt-6 flex min-h-[27rem] flex-col gap-3 outline-none"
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
          {progress.detail ? (
            <>
              <Bubble from="patient">{progress.detail}</Bubble>
              <Bubble from="assistant" late>
                Thank you. Dr. Rana has two free consultation times on Thursday. Which suits you?
              </Bubble>
            </>
          ) : null}
          {progress.slot ? (
            <>
              <Bubble from="patient">Thursday at {progress.slot}, please.</Bubble>
              <Bubble from="assistant" late>
                Booked for Thursday at {progress.slot}. I will send a reminder the day before.
              </Bubble>
            </>
          ) : null}
          {progress.staff ? (
            <Bubble from="staff">
              Good morning, this is reception.{" "}
              {progress.slot ? "I can see your booking and I am here if you have questions." : "I have your question and will check it with the dentist now."}
            </Bubble>
          ) : null}
        </div>
        <div className="mt-6 min-h-[10.5rem] border-t border-sky-deep pt-5 sm:min-h-[8.5rem]">
          <p className="text-base text-mute">{prompt}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {!question
              ? demoQuestions.map((item) => (
                  <button key={item.id} type="button" className={choice} onClick={() => advance({ question: item.id })}>
                    {item.ask}
                  </button>
                ))
              : null}
            {question?.qualify && !progress.detail
              ? question.qualify.map((detail) => (
                  <button key={detail} type="button" className={choice} onClick={() => advance({ ...progress, detail })}>
                    {detail}
                  </button>
                ))
              : null}
            {offering
              ? demoDay
                  .filter((entry) => entry.free)
                  .map((entry) => (
                    <button
                      key={entry.time}
                      type="button"
                      className={`${choice} min-w-[9.5rem]`}
                      onClick={() => advance({ ...progress, slot: entry.time })}
                    >
                      <span className="block text-sm font-normal">Thursday, Dr. Rana</span>
                      {entry.time}
                    </button>
                  ))
              : null}
            {question ? (
              <button type="button" className={choice} onClick={() => advance({})}>
                Start again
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
            const offered = offering && entry.free;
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
        <div className="mt-6 min-h-[8.5rem] border-l-4 border-curing pl-4">
          <h4 className="text-base font-semibold">Notification to your team</h4>
          <p role="status" className="mt-1 text-base leading-relaxed">
            {notice}
          </p>
          {settled && !progress.staff ? (
            <button
              type="button"
              onClick={() => advance({ ...progress, staff: true })}
              className="mt-3 h-11 rounded-full border border-curing/60 px-5 text-curing-deep text-base font-medium transition hover:border-curing hover:bg-curing hover:text-white"
            >
              Take over as reception
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
