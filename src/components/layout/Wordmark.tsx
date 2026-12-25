"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoMark from "@/components/ui/LogoMark";
import { cn } from "@/lib/utils";

const letters = [..."cloudrika"];

export default function Wordmark({ className }: { className?: string }) {
  const path = usePathname();

  return (
    <Link href="/" aria-label="Cloudrika home" className={cn("group/logo inline-flex min-h-11 items-center", className)}>
      <span key={path} aria-hidden="true" className="flex items-center gap-2 sm:gap-2.5">
        <span className="logo-roll block h-9 w-9 sm:h-10 sm:w-10">
          <LogoMark size="100%" className="block" />
        </span>
        <span className="flex overflow-hidden font-logo text-[1.625rem] font-medium leading-[1.3] tracking-[-0.02em] text-ink sm:text-[1.8rem]">
          {letters.map((letter, index) => (
            <span
              key={index}
              className="logo-letter inline-block"
              style={{ animationDelay: `${250 + index * 45}ms`, transitionDelay: `${index * 25}ms` }}
            >
              {letter}
            </span>
          ))}
        </span>
      </span>
    </Link>
  );
}
