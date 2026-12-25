"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = { children: ReactNode; className?: string; delay?: number; lift?: boolean };

export default function Reveal({ children, className, delay = 0, lift = false }: Props) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        node.dataset.reveal = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={box}
      data-reveal="waiting"
      style={{ transitionDelay: delay ? `${delay}s` : undefined }}
      className={cn("reveal", lift && "reveal-lift", className)}
    >
      {children}
    </div>
  );
}
