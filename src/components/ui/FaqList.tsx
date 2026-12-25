import type { Faq } from "@/lib/content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";

export default function FaqList({ items }: { items: readonly Faq[] }) {
  return (
    <Accordion type="single" collapsible className="grid gap-3">
      {items.map((faq) => (
        <AccordionItem key={faq.question} value={faq.question}>
          <AccordionTrigger>{faq.question}</AccordionTrigger>
          <AccordionContent forceMount>{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
