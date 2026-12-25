"use client";

import { useState } from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import {
  WEEK_HOURS,
  closeOptions,
  closedHours,
  closingWord,
  dayOptions,
  defaultHours,
  hourLabel,
  openOptions,
  type Hours,
} from "@/lib/hours";
import DiaryColumn from "./DiaryColumn";
import DiaryStrip from "./DiaryStrip";

type SelectProps = {
  label: string;
  value: number;
  options: readonly number[];
  format: (value: number) => string;
  onChange: (value: number) => void;
};

function InlineSelect({ label, value, options, format, onChange }: SelectProps) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      className="mx-1 h-11 cursor-pointer rounded-md border border-white/50 bg-ink px-2 text-base font-medium text-white transition hover:border-white"
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {format(option)}
        </option>
      ))}
    </select>
  );
}

export default function Hero() {
  const [hours, setHours] = useState<Hours>(defaultHours);

  return (
    <section className="on-ink bg-ink text-white lg:grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,44%)]">
      <div className="flex flex-col justify-center px-5 py-10 sm:px-8 sm:py-14 lg:py-12 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-12">
        <h1 className="text-hero font-semibold">
          <span className="block">Your clinic closes at {closingWord(hours.close)}.</span>
          <span className="block">Your patients don’t.</span>
        </h1>
        <DiaryStrip hours={hours} />
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">
          Cloudrika builds the website and the AI front desk that answer dental and aesthetic patients on
          WhatsApp, Instagram and your site, then book them into the software you already use.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/#audit">Get a free audit</ButtonLink>
          <ButtonLink href="/#check" className="border border-white/50 !bg-transparent hover:border-white">
            Find your biggest leak
          </ButtonLink>
        </div>
        <div className="mt-9 max-w-lg border-t border-white/25 pt-5">
          <p className="text-base leading-[3.25rem]">
            Open
            <InlineSelect
              label="Opening time"
              value={hours.open}
              options={openOptions}
              format={hourLabel}
              onChange={(open) => setHours({ ...hours, open })}
            />
            to
            <InlineSelect
              label="Closing time"
              value={hours.close}
              options={closeOptions}
              format={hourLabel}
              onChange={(close) => setHours({ ...hours, close })}
            />
            for
            <InlineSelect
              label="Days open each week"
              value={hours.days}
              options={dayOptions}
              format={(days) => `${days} days`}
              onChange={(days) => setHours({ ...hours, days })}
            />
            a week.
          </p>
          <p aria-live="polite" className="mt-2 font-display text-item font-medium">
            That leaves {closedHours(hours)} of the week’s {WEEK_HOURS} hours with the clinic closed.
          </p>
        </div>
      </div>
      <DiaryColumn hours={hours} />
    </section>
  );
}
