import { createMongoStore } from "./mongoStore";
import { canNotify } from "./notify";
import type { BookingRecord, LeadRecord } from "./types";

export interface Store {
  readonly durable: boolean;
  takenSlots(): Promise<ReadonlySet<number>>;
  reserve(booking: BookingRecord): Promise<boolean>;
  saveLead(lead: LeadRecord): Promise<void>;
}

type Memory = { bookings: Map<number, BookingRecord>; leads: LeadRecord[] };

const LEAD_LIMIT = 500;

const memory = (): Memory => {
  const scope = globalThis as typeof globalThis & { cloudrikaMemory?: Memory };
  scope.cloudrikaMemory ??= { bookings: new Map(), leads: [] };
  return scope.cloudrikaMemory;
};

const memoryStore: Store = {
  durable: false,
  async takenSlots() {
    return new Set(memory().bookings.keys());
  },
  async reserve(booking) {
    const { bookings } = memory();
    if (bookings.has(booking.slot)) return false;
    bookings.set(booking.slot, booking);
    return true;
  },
  async saveLead(lead) {
    const { leads } = memory();
    leads.push(lead);
    if (leads.length > LEAD_LIMIT) leads.shift();
  },
};

const uri = process.env.MONGODB_URI;

export const store: Store = uri ? createMongoStore(uri) : memoryStore;

export const canReceive = (): boolean =>
  store.durable || canNotify() || process.env.NODE_ENV !== "production";
