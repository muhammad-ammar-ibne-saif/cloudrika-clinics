export type FieldErrors = Record<string, string>;

export type CommonInput = {
  name: string;
  email: string;
  phone: string;
  clinic: string;
  treatment: string;
  website: string;
  software: string;
};

export type ContactInput = CommonInput & { message: string };

export type BookingInput = CommonInput & {
  slot: number;
  timezone: string;
  notes: string;
};

export type LeadRecord = { ref: string; receivedAt: string; data: ContactInput };

export type BookingRecord = BookingInput & { ref: string; receivedAt: string };

export type BookingSummary = {
  ref: string;
  name: string;
  startIso: string;
  endIso: string;
};

export type ActionState =
  | { status: "idle" }
  | {
      status: "error";
      message: string;
      errors: FieldErrors;
      values: Record<string, string>;
      takenSlot?: number;
    }
  | { status: "success"; message: string; ref: string; booking?: BookingSummary };

export const initialState: ActionState = { status: "idle" };
