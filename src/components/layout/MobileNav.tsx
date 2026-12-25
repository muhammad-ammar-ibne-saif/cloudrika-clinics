"use client";

import Link from "next/link";
import { useRef } from "react";
import { navLinks } from "@/lib/content";

export default function MobileNav() {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => ref.current?.removeAttribute("open");

  return (
    <details ref={ref} className="group lg:hidden">
      <summary className="flex h-11 cursor-pointer items-center gap-2 rounded-full border border-white/30 px-4 text-sm font-medium">
        <span className="relative block h-2.5 w-4">
          <span className="absolute inset-x-0 top-0 h-0.5 bg-white transition group-open:top-1 group-open:rotate-45" />
          <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white transition group-open:bottom-1 group-open:-rotate-45" />
        </span>
        Menu
      </summary>
      <nav
        aria-label="Primary"
        className="absolute inset-x-0 top-full animate-open border-b border-white/15 bg-ink px-5 pb-6 pt-2"
      >
        <ul className="flex flex-col">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={close}
                className="block border-b border-white/15 py-4 text-xl font-medium last:border-0"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
