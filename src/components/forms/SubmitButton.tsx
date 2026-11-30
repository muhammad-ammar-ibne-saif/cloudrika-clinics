"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

type Props = { children: ReactNode; pendingLabel: string; disabled?: boolean };

export default function SubmitButton({ children, pendingLabel, disabled = false }: Props) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-curing px-8 text-base font-semibold text-white transition duration-200 hover:bg-curing-deep active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-ink/25"
    >
      {pending ? (
        <>
          <svg viewBox="0 0 24 24" className="h-5 w-5 animate-spin" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.3" />
            <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          {pendingLabel}
        </>
      ) : (
        children
      )}
    </button>
  );
}
