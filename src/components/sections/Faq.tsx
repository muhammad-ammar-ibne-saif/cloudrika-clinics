import Link from "next/link";
import Container from "@/components/ui/Container";
import FaqList from "@/components/ui/FaqList";
import { homeFaqs } from "@/lib/content";
import Reveal from "@/motion/Reveal";

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 py-16 sm:py-24">
      <Container className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <Reveal>
          <h2 className="text-section font-semibold">Good questions.</h2>
          <Link
            href="/faq"
            className="mt-3 inline-flex min-h-11 items-center font-semibold text-curing-deep underline decoration-curing/40 underline-offset-4 transition hover:decoration-curing"
          >
            See all questions
          </Link>
        </Reveal>
        <Reveal delay={0.1}>
          <FaqList items={homeFaqs} />
        </Reveal>
      </Container>
    </section>
  );
}
