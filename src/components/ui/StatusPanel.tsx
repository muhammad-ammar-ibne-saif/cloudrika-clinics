"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function StatusPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, []);

  return (
    <div ref={panel} tabIndex={-1} role="status" className={`outline-none ${className}`}>
      {children}
    </div>
  );
}
