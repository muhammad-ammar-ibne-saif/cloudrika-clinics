"use client";

import { useActionState, useMemo, useReducer, type ReactNode } from "react";
import { submitBooking } from "@/app/actions";
import Icon from "@/components/ui/Icon";
import { addMonths, monthsBetween, parseKey } from "@/lib/calendar";
import { treatmentOptions } from "@/lib/content";
import {
  TIMEZONES,
  groupByDate,
  keyLabel,
  slotDateKey,
  slotTime,
  type TimezoneId,
} from "@/lib/format";
import { SLOT_MS } from "@/lib/slots";
import { initialState } from "@/lib/types";
import Calendar from "./Calendar";
import Confirmation from "./Confirmation";
import { ChipGroup, Field, TextArea, TextInput } from "./Field";
import PrivacyLink from "./PrivacyLink";
import SubmitButton from "./SubmitButton";

type Props = { slots: readonly number[]; now: number };

type State = { tz: TimezoneId; month: number; date: string | null; slot: number | null };

type Action =
  | { type: "timezone"; tz: TimezoneId }
  | { type: "month"; step: 1 | -1 }
  | { type: "date"; date: string }
  | { type: "slot"; slot: number };

const MAX_MONTH = 2;
const DEFAULT_TZ: TimezoneId = "Asia/Dubai";

const todayIn = (now: number, tz: TimezoneId): string => slotDateKey(Math.floor(now / SLOT_MS), tz);

const init = ({ slots, now }: Props): State => {
  const first = slots[0];
  const base = { tz: DEFAULT_TZ, date: null, slot: null };
  if (first === undefined) return { ...base, month: 0 };
  const distance = monthsBetween(parseKey(todayIn(now, DEFAULT_TZ)), parseKey(slotDateKey(first, DEFAULT_TZ)));
  return { ...base, month: Math.min(MAX_MONTH, Math.max(0, distance)) };
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "timezone":
      return { ...state, tz: action.tz, date: null, slot: null };
    case "month":
      return { ...state, month: Math.min(MAX_MONTH, Math.max(0, state.month + action.step)) };
    case "date":
      return { ...state, date: action.date, slot: null };
    case "slot":
      return { ...state, slot: action.slot };
  }
};

function Step({ number, title }: { number: number; title: string }) {
  return (
    <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold tracking-tight">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-sm text-white">{number}</span>
      {title}
    </h2>
  );
}

function Notice({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-xl bg-gingiva/30 px-4 py-3 text-sm font-medium text-gingiva-deep">
      {children}
    </p>
  );
}

export default function BookingFlow(props: Props) {
  const [state, dispatch] = useReducer(reducer, props, init);
  const [result, action] = useActionState(submitBooking, initialState);

  const taken = result.status === "error" ? result.takenSlot : undefined;
  const errors = result.status === "error" ? result.errors : {};
  const values = result.status === "error" ? result.values : {};

  const open = useMemo(() => props.slots.filter((slot) => slot !== taken), [props.slots, taken]);
  const availability = useMemo(() => groupByDate(open, state.tz), [open, state.tz]);

  const slot = state.slot === taken ? null : state.slot;
  const today = todayIn(props.now, state.tz);
  const month = addMonths(parseKey(today), state.month);
  const times = state.date ? (availability.get(state.date) ?? []) : [];
  const zone = TIMEZONES.find((item) => item.id === state.tz)?.label ?? "";
  const when =
    slot === null
      ? null
      : `${keyLabel(slotDateKey(slot, state.tz))}, ${slotTime(slot, state.tz)} to ${slotTime(slot + 1, state.tz)} ${zone} time`;

  if (result.status === "success" && result.booking) {
    return <Confirmation booking={result.booking} when={when ?? ""} />;
  }

  return (
    <form action={action} noValidate className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
      <div>
        <Step number={1} title="Choose a day" />
        <div role="group" aria-label="Timezone" className="mb-4 inline-flex rounded-full border border-shade bg-white p-1">
          {TIMEZONES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={state.tz === item.id}
              onClick={() => dispatch({ type: "timezone", tz: item.id })}
              className={`h-10 rounded-full px-5 text-sm font-medium transition ${
                state.tz === item.id ? "bg-ink text-white" : "hover:bg-porcelain"
              }`}
            >
              {item.label} time
            </button>
          ))}
        </div>
        <Calendar
          month={month}
          today={today}
          availability={availability}
          selected={state.date}
          canPrevious={state.month > 0}
          canNext={state.month < MAX_MONTH}
          onStep={(step) => dispatch({ type: "month", step })}
          onSelect={(date) => dispatch({ type: "date", date })}
        />
        <div className="mt-10">
          <Step number={2} title="Choose a time" />
          <div className="min-h-24">
            {state.date ? (
              <div key={state.date} className="animate-rise">
                <p className="mb-3 text-sm text-mute">
                  {keyLabel(state.date)}, {zone} time
                </p>
                <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {times.map((time) => (
                    <li key={time}>
                      <button
                        type="button"
                        aria-pressed={slot === time}
                        onClick={() => dispatch({ type: "slot", slot: time })}
                        className={`h-12 w-full rounded-xl border text-sm font-medium transition ${
                          slot === time
                            ? "border-ink bg-ink text-white"
                            : "border-shade bg-white hover:border-ink"
                        }`}
                      >
                        {slotTime(time, state.tz)}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-base text-mute">Pick a day to see the times we have open.</p>
            )}
            {errors.slot ? <div className="mt-4"><Notice>{errors.slot}</Notice></div> : null}
          </div>
        </div>
      </div>

      <div>
        <Step number={3} title="Your details" />
        <div className="grid gap-5 rounded-[1.75rem] bg-white p-5 sm:p-8">
          <p
            className={`flex items-start gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
              when ? "bg-curing/10 text-ink" : "bg-porcelain text-mute"
            }`}
          >
            <Icon name="clock" size={18} className="mt-0.5 shrink-0" />
            {when ?? "No time chosen yet."}
          </p>
          {result.status === "error" && !errors.slot ? <Notice>{result.message}</Notice> : null}
          <Field label="Your name" name="name" error={errors.name}>
            <TextInput name="name" autoComplete="name" defaultValue={values.name} error={errors.name} />
          </Field>
          <Field label="Clinic name" name="clinic" error={errors.clinic}>
            <TextInput name="clinic" autoComplete="organization" defaultValue={values.clinic} error={errors.clinic} />
          </Field>
          <Field label="Work email" name="email" error={errors.email}>
            <TextInput
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              defaultValue={values.email}
              error={errors.email}
            />
          </Field>
          <Field label="WhatsApp number" name="phone" error={errors.phone}>
            <TextInput
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="+971 50 000 0000"
              defaultValue={values.phone}
              error={errors.phone}
            />
          </Field>
          <Field label="Clinic website (optional)" name="website" error={errors.website}>
            <TextInput
              name="website"
              autoComplete="url"
              inputMode="url"
              placeholder="yourclinic.com"
              defaultValue={values.website}
              error={errors.website}
            />
          </Field>
          <Field label="Booking or CRM software (optional)" name="software" error={errors.software}>
            <TextInput
              name="software"
              placeholder="Name of your software, or none"
              defaultValue={values.software}
              error={errors.software}
            />
          </Field>
          <ChipGroup
            legend="Which treatment do you want more patients for?"
            name="treatment"
            options={treatmentOptions}
            defaultValue={values.treatment}
            error={errors.treatment}
          />
          <Field label="Anything we should look at first? (optional)" name="notes">
            <TextArea name="notes" rows={3} defaultValue={values.notes} />
          </Field>
          <input type="hidden" name="slot" value={slot ?? ""} />
          <input type="hidden" name="timezone" value={state.tz} />
          <input
            type="text"
            name="nickname"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
          />
          <SubmitButton pendingLabel="Booking your call" disabled={slot === null}>
            Confirm booking
          </SubmitButton>
          <p className="text-sm text-mute">We use your details only to run this call and follow up. <PrivacyLink /></p>
        </div>
      </div>
    </form>
  );
}
