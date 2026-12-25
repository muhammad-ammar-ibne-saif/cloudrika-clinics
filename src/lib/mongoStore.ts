import type { Db } from "mongodb";
import { SLOT_MS } from "./slots";
import type { Store } from "./store";
import type { BookingRecord, LeadRecord } from "./types";

const DUPLICATE_KEY = 11000;
const CONNECT_TIMEOUT_MS = 5000;
const SOCKET_TIMEOUT_MS = 10_000;

type Scope = typeof globalThis & { cloudrikaDb?: Promise<Db> };

const open = async (uri: string): Promise<Db> => {
  const { MongoClient } = await import("mongodb");
  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: CONNECT_TIMEOUT_MS,
    connectTimeoutMS: CONNECT_TIMEOUT_MS,
    socketTimeoutMS: SOCKET_TIMEOUT_MS,
  });
  try {
    const db = client.db(process.env.MONGODB_DB || "cloudrika");
    await db.collection("bookings").createIndex({ slot: 1 }, { unique: true });
    return db;
  } catch (error) {
    await client.close();
    throw error;
  }
};

const connect = (uri: string): Promise<Db> => {
  const scope = globalThis as Scope;
  scope.cloudrikaDb ??= open(uri).catch((error) => {
    scope.cloudrikaDb = undefined;
    throw error;
  });
  return scope.cloudrikaDb;
};

export const createMongoStore = (uri: string): Store => {
  const bookings = async () => (await connect(uri)).collection<BookingRecord>("bookings");
  const leads = async () => (await connect(uri)).collection<LeadRecord>("leads");

  return {
    durable: true,
    async takenSlots() {
      const collection = await bookings();
      const upcoming = { slot: { $gte: Math.floor(Date.now() / SLOT_MS) } };
      const rows = await collection.find(upcoming, { projection: { slot: 1, _id: 0 } }).toArray();
      return new Set(rows.map((row) => row.slot));
    },
    async reserve(booking) {
      const collection = await bookings();
      try {
        await collection.insertOne({ ...booking });
        return true;
      } catch (error) {
        if ((error as { code?: number }).code === DUPLICATE_KEY) return false;
        throw error;
      }
    },
    async saveLead(lead) {
      const collection = await leads();
      await collection.insertOne({ ...lead });
    },
  };
};
