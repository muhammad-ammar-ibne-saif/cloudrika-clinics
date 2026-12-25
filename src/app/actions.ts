"use server";

import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { sendEmail } from "@/lib/email";
import { TIMEZONES, keyLabel, slotDateKey, slotTime } from "@/lib/format";
import { notify } from "@/lib/notify";
import { allow } from "@/lib/rateLimit";
import { SLOT_MS, openSlotIndexes } from "@/lib/slots";
import { site } from "@/lib/site";
import { canReceive, store } from "@/lib/store";
import type { ActionState, FieldErrors, LeadRecord } from "@/lib/types";
import { parseAudit, parseBooking, parseContact } from "@/lib/validation";

const WINDOW_MS = 10 * 60_000;
const ATTEMPTS = 6;
const SLOT_TAKEN = "That time is no longer available. Pick another time.";
const NOT_SAVED = `We could not save your request, so it has not reached us. Try again in a minute or email ${site.email}.`;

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

const isLimited = async (scope: string): Promise<boolean> => {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  return !allow(`${scope}:${ip}`, ATTEMPTS, WINDOW_MS);
};

const decoy: ActionState = { status: "success", message: "Received.", ref: "OK" };

const receiveLead = async (lead: LeadRecord): Promise<boolean> => {
  if (!canReceive()) {
    console.error("lead refused: set MONGODB_URI or LEAD_WEBHOOK_URL or email settings");
    return false;
  }

  const [saved, delivered] = await Promise.all([
    store.saveLead(lead).then(
      () => true,
      (error) => {
        console.error("lead not saved", error);
        return false;
      },
    ),
    notify({ type: lead.kind, ref: lead.ref, ...lead.data }),
  ]);
  const kept = saved && (store.durable || process.env.NODE_ENV !== "production");
  return kept || delivered;
};

export async function submitContact(_previous: ActionState, form: FormData): Promise<ActionState> {
  if (isBot(form)) return decoy;
  if (await isLimited("contact")) return failure("Too many attempts. Wait a few minutes and try again.", {}, form);

  const parsed = parseContact(form);
  if (!parsed.ok) return failure("Check the highlighted fields and try again.", parsed.errors, form);

  const ref = reference();
  const received = await receiveLead({ kind: "contact", ref, receivedAt: new Date().toISOString(), data: parsed.data });
  if (!received) return failure(NOT_SAVED, {}, form);

  return { status: "success", message: "Message received.", ref };
}

export async function submitAudit(_previous: ActionState, form: FormData): Promise<ActionState> {
  if (isBot(form)) return decoy;
  if (await isLimited("audit")) return failure("Too many attempts. Wait a few minutes and try again.", {}, form);

  const parsed = parseAudit(form);
  if (!parsed.ok) return failure("Check the highlighted fields and try again.", parsed.errors, form);

  const ref = reference();
  const received = await receiveLead({ kind: "audit", ref, receivedAt: new Date().toISOString(), data: parsed.data });
  if (!received) return failure(NOT_SAVED, {}, form);

  return { status: "success", message: "Audit requested.", ref };
}

export async function submitBooking(_previous: ActionState, form: FormData): Promise<ActionState> {
  if (isBot(form)) return decoy;
  if (await isLimited("booking")) return failure("Too many attempts. Wait a few minutes and try again.", {}, form);

  const parsed = parseBooking(form);
  if (!parsed.ok) return failure("Check the highlighted fields and try again.", parsed.errors, form);

  if (!canReceive()) {
    console.error("booking refused: set MONGODB_URI or LEAD_WEBHOOK_URL");
    return failure(NOT_SAVED, {}, form);
  }

  const { data } = parsed;
  const ref = reference();
  try {
    const taken = await store.takenSlots();
    const open = openSlotIndexes(new Date(), taken).includes(data.slot);
    const reserved = open && (await store.reserve({ ...data, ref, receivedAt: new Date().toISOString() }));
    if (!reserved) return failure(SLOT_TAKEN, { slot: SLOT_TAKEN }, form, data.slot);
  } catch (error) {
    console.error("booking not saved", error);
    return failure(NOT_SAVED, {}, form);
  }

  const start = new Date(data.slot * SLOT_MS);
  const startIso = start.toISOString();
  const endIso = new Date(start.getTime() + SLOT_MS).toISOString();

  const zone = TIMEZONES.find((item) => item.id === data.timezone)?.label ?? "";
  const when = `${keyLabel(slotDateKey(data.slot, data.timezone))}, ${slotTime(data.slot, data.timezone)} ${zone} time`;

  const [, emailed] = await Promise.all([
    notify({ type: "booking", ref, when, startIso, endIso, ...data }),
    sendEmail({
      to: [data.email],
      subject: "Your free clinic audit call is booked",
      text: `Your 30 minute audit call with ${site.name} is booked.\n\n${when}\nReference: ${ref}\n\nWe will email you how to join before the call. To change or cancel it, reply to this email or write to ${site.email}.\n\nIf you did not book this, tell us and we will remove it.`,
      replyTo: site.email,
    }),
  ]);

  return {
    status: "success",
    message: "Booked.",
    ref,
    booking: { ref, name: data.name, startIso, endIso, emailed },
  };
}
