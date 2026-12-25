"use client";

import { useState } from "react";
import { control } from "@/components/forms/Field";

const fields = [
  { id: "spend", label: "Advertising spend last month" },
  { id: "enquiries", label: "Enquiries it brought in" },
  { id: "booked", label: "Consultations booked" },
  { id: "attended", label: "Patients who attended" },
] as const;

type Values = Partial<Record<(typeof fields)[number]["id"], string>>;

const amount = (value?: string): number => Math.max(0, Number(value) || 0);
const each = (spend: number, count: number): string =>
  spend > 0 && count > 0 ? (spend / count).toLocaleString("en-GB", { maximumFractionDigits: 0 }) : "-";

export default function CostCalculator() {
  const [values, setValues] = useState<Values>({});
  const spend = amount(values.spend);

  return (
    <div className="grid gap-8 rounded-md bg-white p-5 sm:p-10 lg:grid-cols-2 lg:gap-14">
      <div>
        <h2 className="text-item font-semibold">What does a booked consultation cost you?</h2>
        <p className="mt-2 text-base leading-relaxed text-mute">
          Use your own numbers, in any currency. Nothing you type here leaves your browser.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <label key={field.id} className="flex flex-col justify-end gap-2 text-base font-medium">
              {field.label}
              <input
                type="number"
                min="0"
                inputMode="decimal"
                value={values[field.id] ?? ""}
                onChange={(event) => setValues({ ...values, [field.id]: event.target.value })}
                className={`h-12 border-mute/80 ${control}`}
              />
            </label>
          ))}
        </div>
      </div>
      <dl aria-live="polite" className="self-end text-lg">
        {[
          ["Cost per enquiry", each(spend, amount(values.enquiries))],
          ["Cost per booked consultation", each(spend, amount(values.booked))],
          ["Cost per patient who attended", each(spend, amount(values.attended))],
        ].map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 border-t border-ink/20 py-4 last:border-b">
            <dt>{label}</dt>
            <dd className="font-display text-item font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
