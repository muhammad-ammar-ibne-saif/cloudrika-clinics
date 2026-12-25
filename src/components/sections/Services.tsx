import Link from "next/link";
import Container from "@/components/ui/Container";
import ServiceArt from "@/components/vectors/ServiceArt";
import { offers, type OfferId } from "@/lib/content";
import { cn } from "@/lib/utils";
import Words from "@/motion/Words";
import Reveal from "@/motion/Reveal";

const cards: readonly { id: OfferId; title: string; text: string; link: string; wide?: boolean }[] = [
  { id: "reception", title: "AI front desk", text: "Every channel answered. Every booking in one diary.", link: "See the front desk", wide: true },
  { id: "site", title: "Booking website", text: "Find a treatment, tap, booked.", link: "See clinic websites" },
  { id: "growth", title: "Patient growth", text: "Marketing you can count in consultations.", link: "See clinic marketing" },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-16 py-16 sm:py-24">
      <Container>
        <Words text="Three ways we help." />
        <ul className="mt-9 grid gap-4 sm:gap-5 md:grid-cols-2">
          {cards.map((card, index) => (
            <li key={card.id} className={cn(card.wide && "md:col-span-2")}>
              <Reveal lift delay={index * 0.08} className="h-full">
                <Link
                  href={offers.find((offer) => offer.id === card.id)?.href ?? "/"}
                  className={cn(
                    "group grid h-full overflow-hidden rounded-3xl bg-sky/70 transition-colors duration-300 hover:bg-sky",
                    card.wide && "md:grid-cols-[1fr_1.5fr] md:items-center",
                  )}
                >
                  <div className={cn("p-6 sm:p-9", !card.wide && "pb-0 sm:pb-0")}>
                    <h3 className="text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em]">{card.title}</h3>
                    <p className="mt-2 max-w-xs text-lg leading-snug text-mute">{card.text}</p>
                    <span className="mt-4 inline-block font-semibold text-curing-deep underline decoration-curing/40 underline-offset-4 transition group-hover:decoration-curing">
                      {card.link}
                    </span>
                  </div>
                  <ServiceArt id={card.id} className={cn("w-full", card.wide ? "aspect-[560/240] px-4 pb-5 md:p-6" : "mt-4 aspect-[360/240]")} />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
