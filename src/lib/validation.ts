import { offers, treatmentOptions } from "./content";
import { TIMEZONES } from "./format";
import type { AuditInput, BookingInput, CommonInput, ContactInput, FieldErrors } from "./types";

export type Parsed<T> = { ok: true; data: T } | { ok: false; errors: FieldErrors };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^\+?[0-9\s().\-]{7,20}$/;

const read = (form: FormData, key: string, max: number): string => {
  const value = form.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
};

const normaliseSite = (raw: string): string | null => {
  if (!raw) return "";
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(candidate);
    return url.hostname.includes(".") ? url.toString() : null;
  } catch {
    return null;
  }
};

const readCommon = (form: FormData): { values: CommonInput; errors: FieldErrors } => {
  const website = normaliseSite(read(form, "website", 200));
  const values: CommonInput = {
    name: read(form, "name", 80),
    email: read(form, "email", 120).toLowerCase(),
    phone: read(form, "phone", 24),
    clinic: read(form, "clinic", 100),
    treatment: read(form, "treatment", 40),
    website: website ?? "",
    software: read(form, "software", 60),
  };
  const errors: FieldErrors = {};

  if (values.name.length < 2) errors.name = "Enter your full name.";
  if (!emailPattern.test(values.email)) errors.email = "Enter a valid email, like name@clinic.com.";
  if (!phonePattern.test(values.phone)) errors.phone = "Enter a phone or WhatsApp number with the country code.";
  if (values.clinic.length < 2) errors.clinic = "Enter your clinic name.";
  if (!treatmentOptions.includes(values.treatment)) errors.treatment = "Choose the treatment you want more patients for.";
  if (website === null) errors.website = "Enter a valid website address, like clinic.com.";

  return { values, errors };
};

export const parseContact = (form: FormData): Parsed<ContactInput> => {
  const { values, errors } = readCommon(form);
  const message = read(form, "message", 1200);

  if (message.length < 10) errors.message = "Tell us a little more, at least one sentence.";
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return { ok: true, data: { ...values, message } };
};

export const parseAudit = (form: FormData): Parsed<AuditInput> => {
  const { values, errors: common } = readCommon(form);
  const errors: FieldErrors = {};
  for (const key of ["name", "email", "clinic", "website"]) {
    if (common[key]) errors[key] = common[key];
  }
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const { name, email, clinic, website } = values;
  const startWith = read(form, "startWith", 20);

  return {
    ok: true,
    data: {
      name,
      email,
      clinic,
      website,
      marketing: form.get("marketing") === "yes" ? "yes" : "no",
      startWith: offers.some((offer) => offer.id === startWith) ? startWith : "",
    },
  };
};

export const parseBooking = (form: FormData): Parsed<BookingInput> => {
  const { values, errors } = readCommon(form);
  const slot = Number(read(form, "slot", 12));
  const timezone = read(form, "timezone", 40);

  if (!Number.isInteger(slot) || slot <= 0) errors.slot = "Pick a day and a time for your call.";
  if (!TIMEZONES.some((zone) => zone.id === timezone)) errors.timezone = "Choose a timezone.";
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return { ok: true, data: { ...values, slot, timezone, notes: read(form, "notes", 600) } };
};
