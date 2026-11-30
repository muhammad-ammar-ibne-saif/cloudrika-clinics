import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { pilotWeeks } from "@/lib/content";

const asks = [
  "Your permission to publish the results as a case study",
  "One named contact who can approve answers and prices within a day",
];

export default function Pilot() {
  return (
    <section id="pilot" className="on-ink scroll-mt-16 bg-ink py-20 text-white sm:py-28">
      <Container>
        <Reveal>
          <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            Founding clinic pilot: 30 days, a small number of clinics.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            We are building our first case studies with clinics in Dubai, Abu Dhabi and the UK. You get a
            reduced setup fee and priority support. We get measured results.
          </p>
        </Reveal>
        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {pilotWeeks.map((week, index) => (
            <li key={week.title}>
              <Reveal variant="growx" delay={index * 150} className="h-0.5 bg-curing-light" />
              <Reveal delay={index * 150 + 200}>
                <p className="mt-5 text-sm font-semibold text-gingiva">Week {index + 1}</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight">{week.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-white/70">{week.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="mt-16 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-lg font-semibold">What we ask in return</p>
            <ul className="mt-3 flex flex-col gap-2.5">
              {asks.map((ask) => (
                <li key={ask} className="flex gap-3 text-base text-white/80">
                  <Icon name="check" size={20} className="mt-0.5 shrink-0 text-gingiva" />
                  {ask}
                </li>
              ))}
            </ul>
          </div>
          <ButtonLink href="/book" variant="light">
            Apply for a pilot spot
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
