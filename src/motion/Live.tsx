"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function Live({ children, className }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      node.dataset.live = String(entry?.isIntersecting ?? false);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} data-live="false" className={className}>
      {children}
    </div>
  );
}
