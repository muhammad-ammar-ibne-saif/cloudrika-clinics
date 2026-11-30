import type { Metadata } from "next";
import BookingFlow from "@/components/forms/BookingFlow";
import Container from "@/components/ui/Container";
import { openSlotIndexes } from "@/lib/slots";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Book a free audit",
  description: "Pick a time for a free 30 minute audit call about your clinic's website, search and enquiry handling.",
  alternates: { canonical: "/book" },
};

export default async function BookPage() {
  const now = Date.now();
  const taken = await store.takenSlots();
  const slots = openSlotIndexes(new Date(now), taken);

  return (
    <Container className="pb-24 pt-12 sm:pt-16">
      <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
        Book your free audit.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mute">
        A 30 minute call, Monday to Friday. We review your website and Google listing beforehand, so the
        time is spent on what to fix.
      </p>
      <div className="mt-12">
        <BookingFlow slots={slots} now={now} />
      </div>
    </Container>
  );
}
