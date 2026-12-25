"use client";

import { stagger } from "motion/react";
import * as m from "motion/react-m";
import { cn } from "@/lib/utils";

type Props = { text: string; className?: string };

const word = {
  hidden: { opacity: 0, y: "0.7em", rotate: 4 },
  shown: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 260, damping: 20 } },
} as const;

export default function Words({ text, className }: Props) {
  return (
    <m.h2
      className={cn("text-section font-semibold", className)}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={{ hidden: {}, shown: { transition: { delayChildren: stagger(0.06) } } }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((part, index) => (
          <span key={index}>
            <m.span data-reveal variants={word} className="inline-block origin-bottom-left">
              {part}
            </m.span>{" "}
          </span>
        ))}
      </span>
    </m.h2>
  );
}
