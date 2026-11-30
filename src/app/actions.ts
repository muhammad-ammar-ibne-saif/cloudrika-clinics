"use server";

import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { notify } from "@/lib/notify";
import { allow } from "@/lib/rateLimit";
import { SLOT_MS, openSlotIndexes } from "@/lib/slots";
import { store } from "@/lib/store";
import type { ActionState, FieldErrors } from "@/lib/types";
import { parseBooking, parseContact } from "@/lib/validation";

const WINDOW_MS = 10 * 60_000;
const ATTEMPTS = 6;
const SLOT_TAKEN = "That time is no longer available. Pick another time.";

const echo = (form: FormData): Record<string, string> => {
  const values: Record<string, string> = {};
  form.forEach((value, key) => {
    if (typeof value === "string" && key !== "nickname" && !key.startsWith("$")) values[key] = value;
  });
  return values;
};

const failure = (
  message: string,
  errors: FieldErrors,
  form: FormData,
  takenSlot?: number,
): ActionState => ({ status: "error", message, errors, values: echo(form), takenSlot });

const reference = (): string => randomUUID().slice(0, 8).toUpperCase();

const isBot = (form: FormData): boolean => {
  const trap = form.get("nickname");
  return typeof trap === "string" && trap.length > 0;
};

const isLimited = (scope: string): boolean => {
  const ip = headers().get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  return !allow(`${scope}:${ip}`, ATTEMPTS, WINDOW_MS);
};

const decoy: ActionState = { status: "success", message: "Received.", ref: "OK" };

export async function submitContact(_previous: ActionState, form: FormData): Promise<ActionState> {
  if (isBot(form)) return decoy;
  if (isLimited("contact")) return failure("Too many attempts. Wait a few minutes and try again.", {}, form);

  const parsed = parseContact(form);
  if (!parsed.ok) return failure("Check the highlighted fields and try again.", parsed.errors, form);

  const ref = reference();
  await store.saveLead({ ref, receivedAt: new Date().toISOString(), data: parsed.data });
  await notify({ type: "contact", ref, ...parsed.data });

  return { status: "success", message: "Message received.", ref };
}

export async function submitBooking(_previous: ActionState, form: FormData): Promise<ActionState> {
  if (isBot(form)) return decoy;
  if (isLimited("booking")) return failure("Too many attempts. Wait a few minutes and try again.", {}, form);

  const parsed = parseBooking(form);
  if (!parsed.ok) return failure("Check the highlighted fields and try again.", parsed.errors, form);

  const { data } = parsed;
  const taken = await store.takenSlots();
  if (!openSlotIndexes(new Date(), taken).includes(data.slot)) {
    return failure(SLOT_TAKEN, { slot: SLOT_TAKEN }, form, data.slot);
  }

  const ref = reference();
  const reserved = await store.reserve({ ...data, ref, receivedAt: new Date().toISOString() });
  if (!reserved) return failure(SLOT_TAKEN, { slot: SLOT_TAKEN }, form, data.slot);

  const start = new Date(data.slot * SLOT_MS);
  const startIso = start.toISOString();
  const endIso = new Date(start.getTime() + SLOT_MS).toISOString();

  await notify({ type: "booking", ref, startIso, endIso, ...data });

  return {
    status: "success",
    message: "Booked.",
    ref,
    booking: { ref, name: data.name, startIso, endIso },
  };
}
