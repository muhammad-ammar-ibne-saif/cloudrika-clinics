"use client";

import { useEffect, useRef } from "react";
import { motionOk } from "./config";

const DURATION_MS = 1100;

export default function Count({ value }: { value: number }) {
  const output = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);

  useEffect(() => {
    const node = output.current;
    if (!node || !window.matchMedia(motionOk).matches) return;
    let frame = 0;

    const run = () => {
      const from = shown.current;
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / DURATION_MS);
        shown.current = Math.round(from + (value - from) * (1 - (1 - progress) ** 4));
        node.textContent = String(shown.current);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      run();
    });
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = String(value);
    };
  }, [value]);

  return (
    <span ref={output} suppressHydrationWarning>
      {value}
    </span>
  );
}
