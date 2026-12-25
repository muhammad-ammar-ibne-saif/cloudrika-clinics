"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import LogoMark from "@/components/ui/LogoMark";

type Props = { children: ReactNode; pendingLabel: string; disabled?: boolean };

export default function SubmitButton({ children, pendingLabel, disabled = false }: Props) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className={`inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-curing px-8 text-base font-semibold text-white shadow-[0_4px_0_#1B37B8] transition duration-150 hover:bg-[#4468FF] active:translate-y-[3px] active:shadow-none disabled:cursor-not-allowed ${pending ? "" : "disabled:bg-curing-light disabled:text-ink disabled:shadow-none"}`}
    >
      {pending ? (
        <>
          <LogoMark size={28} tone="mono" motion="loading" />
          {pendingLabel}
        </>
      ) : (
        children
      )}
    </button>
  );
}
