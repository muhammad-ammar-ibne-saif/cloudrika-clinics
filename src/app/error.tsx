"use client";

import Container from "@/components/ui/Container";
import { site } from "@/lib/site";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Container className="py-24 sm:py-32">
      <h1 className="text-section font-semibold">This page did not load.</h1>
      <p className="mt-4 max-w-lg text-lg leading-relaxed text-mute">
        Try again. If it keeps happening, email{" "}
        <a href={`mailto:${site.email}`} className="text-ink underline underline-offset-4">
          {site.email}
        </a>
        .
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 h-12 rounded-full bg-curing px-6 text-base font-medium text-white transition hover:bg-curing-deep"
      >
        Try again
      </button>
    </Container>
  );
}
