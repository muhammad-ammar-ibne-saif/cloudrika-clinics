"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import { closeOptions, closedHours, dayOptions, defaultHours, hourLabel, isClosed, openOptions, type Hours } from "@/lib/hours";
import Count from "@/motion/Count";
import Live from "@/motion/Live";
import Reveal from "@/motion/Reveal";

const days = ["M", "T", "W", "T", "F", "S", "S"] as const;
const hoursOfDay = Array.from({ length: 24 }, (_, hour) => hour);

type SelectProps = {
  label: string;
  value: number;
  options: readonly number[];
  format: (value: number) => string;
  onChange: (value: number) => void;
};

function Picker({ label, value, options, format, onChange }: SelectProps) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium text-mute">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-11 cursor-pointer rounded-xl border border-curing/50 bg-white px-3 text-base font-medium text-ink transition hover:border-curing"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {format(option)}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function ClosedHours() {
  const [hours, setHours] = useState<Hours>(defaultHours);

  return (
    <section className="py-16 sm:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <Reveal>
          <h2 className="text-section font-semibold">
            <span className="sr-only" aria-live="polite">
              {closedHours(hours)} hours a week with nobody at reception.
            </span>
            <span aria-hidden="true">
              <span className="block text-[clamp(5rem,3.5rem+6vw,9rem)] leading-none text-curing">
                <Count value={closedHours(hours)} />
              </span>
              hours a week with nobody at reception.
            </span>
          </h2>
          <div className="mt-7 grid max-w-sm grid-cols-3 gap-3">
            <Picker label="Open" value={hours.open} options={openOptions} format={hourLabel} onChange={(open) => setHours({ ...hours, open })} />
            <Picker label="Close" value={hours.close} options={closeOptions} format={hourLabel} onChange={(close) => setHours({ ...hours, close })} />
            <Picker label="Days" value={hours.days} options={dayOptions} format={String} onChange={(count) => setHours({ ...hours, days: count })} />
          </div>
        </Reveal>
        <Live>
          <div aria-hidden="true">
            <div className="grid gap-1.5">
              {days.map((day, row) => (
                <div key={row} className="grid grid-cols-[1.25rem_1fr] items-center gap-2">
                  <span className="text-sm font-medium text-mute">{day}</span>
                  <span className="grid grid-cols-[repeat(24,minmax(0,1fr))] gap-[3px] sm:gap-1">
                    {hoursOfDay.map((hour) => {
                      const closed = row >= hours.days || isClosed(hour, hours);
                      return (
                        <span
                          key={hour}
                          style={{ transitionDelay: `${(hour + row) * 14}ms` }}
                          className={`cell h-7 rounded-[3px] duration-500 sm:h-9 sm:rounded-md ${closed ? "bg-curing" : "scale-75 bg-sky-deep"}`}
                        />
                      );
                    })}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between pl-7 text-sm text-mute">
              {["12 am", "6 am", "12 pm", "6 pm", "12 am"].map((label, index) => (
                <span key={index}>{label}</span>
              ))}
            </div>
            <p className="mt-4 flex gap-6 pl-7 text-sm font-medium">
              <span className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded bg-curing" />
                Closed
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded bg-sky-deep" />
                Open
              </span>
            </p>
          </div>
        </Live>
      </Container>
    </section>
  );
}
