"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Variant = "rise" | "grow" | "growx";

const variantClass: Record<Variant, string> = {
  rise: "reveal",
  grow: "grow",
  growx: "growx",
};

type Props = {
  children?: ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
};

export default function Reveal({ children, variant = "rise", delay = 0, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        node.setAttribute("data-in", "");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${variantClass[variant]} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
