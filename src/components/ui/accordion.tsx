"use client";

import { Accordion as AccordionPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import Icon from "./Icon";

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({ className, ...props }: ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      className={cn("rounded-2xl bg-sky/60 px-5 transition-colors duration-300 data-[state=open]:bg-sky sm:px-7", className)}
      {...props}
    />
  );
}

export function AccordionTrigger({ children, ...props }: ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header>
      <AccordionPrimitive.Trigger
        className="group flex w-full items-center justify-between gap-5 py-5 text-left font-sans text-lg font-semibold"
        {...props}
      >
        {children}
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-curing transition duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:bg-curing group-data-[state=open]:text-white">
          <Icon name="plus" size={18} />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({ children, ...props }: ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className="grid grid-rows-[1fr] transition-[grid-template-rows,visibility] duration-300 ease-out data-[state=closed]:invisible data-[state=closed]:grid-rows-[0fr]"
      {...props}
    >
      <div className="overflow-hidden">
        <div className="max-w-2xl pb-6 text-base leading-relaxed text-mute">{children}</div>
      </div>
    </AccordionPrimitive.Content>
  );
}
