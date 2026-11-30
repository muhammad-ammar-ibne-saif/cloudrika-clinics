import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { howSteps } from "@/lib/content";

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            One enquiry, from first message to booked consultation.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mute">
            A walk through the AI front desk with a fictional patient, so you can see what she experiences and
            what happens behind the scenes.
          </p>
        </Reveal>
        <ol className="mt-14">
          {howSteps.map((step) => (
            <li
              key={step.title}
              className="grid gap-4 border-t border-shade py-8 last:border-b md:grid-cols-[10rem_1fr] md:gap-10"
            >
              <Reveal>
                <p className="text-base font-semibold text-curing">{step.time}</p>
                <p className="mt-1 text-sm text-mute">{step.where}</p>
              </Reveal>
              <Reveal delay={80}>
                <h3 className="text-2xl font-semibold tracking-tight">{step.title}</h3>
                <dl className="mt-4 grid gap-5 text-base leading-relaxed sm:grid-cols-2 sm:gap-8">
                  <div>
                    <dt className="text-sm font-semibold">What the patient sees</dt>
                    <dd className="mt-1">{step.patient}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-curing">What happens behind the scenes</dt>
                    <dd className="mt-1 text-mute">{step.behind}</dd>
                  </div>
                </dl>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
