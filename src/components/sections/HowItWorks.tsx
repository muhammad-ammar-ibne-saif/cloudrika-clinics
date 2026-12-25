import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { howSteps } from "@/lib/content";
import FrontDeskDemo from "./FrontDeskDemo";

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 py-16 sm:py-24">
      <Container>
        <h2 className="max-w-3xl text-section font-semibold">Message a closed clinic and see who answers.</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-mute">
          Send a message as a patient would at 11:40&nbsp;pm. This is a scripted sample: the clinic, the
          doctor and the diary are fictional.
        </p>
        <div className="mt-10 sm:mt-14">
          <FrontDeskDemo />
        </div>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <ButtonLink href="/#audit">Get a free audit</ButtonLink>
          <p className="text-base text-mute">We check whether your booking software can connect before you commit.</p>
        </div>
      </Container>
      <details className="group mt-12">
        <summary className="cursor-pointer">
          <Container>
            <span className="flex items-center justify-between gap-6 border-t border-ink/25 py-5 text-lg font-semibold">
              What happens behind the scenes, step by step
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/40 transition duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-white">
                <Icon name="plus" />
              </span>
            </span>
          </Container>
        </summary>
        <ol>
          {howSteps.map((step) => (
            <li
              key={step.title}
              className={step.night ? "border-t border-white/20 bg-ink text-white" : "border-t border-shade bg-white last:border-b"}
            >
              <Container className="grid gap-4 py-7 md:grid-cols-[9rem_1fr] md:gap-8 lg:grid-cols-[9rem_1.25fr_1fr] lg:gap-12">
                <p className="text-base font-semibold tabular-nums">
                  {step.time}
                  <span className={`block font-normal ${step.night ? "text-white/75" : "text-mute"}`}>{step.where}</span>
                </p>
                <div>
                  <h3 className="text-item font-semibold">{step.title}</h3>
                  <p className="mt-2 max-w-xl text-lg leading-relaxed">{step.patient}</p>
                  {step.booked ? (
                    <p className="mt-4 inline-block rounded bg-gingiva px-3 py-2 text-base font-semibold text-ink">
                      {step.booked}
                    </p>
                  ) : null}
                </div>
                <div className="md:col-start-2 lg:col-start-3">
                  <p className="text-base font-semibold">Behind the scenes</p>
                  <p className={`mt-1 max-w-xl text-base leading-relaxed ${step.night ? "text-white/80" : "text-mute"}`}>
                    {step.behind}
                  </p>
                </div>
              </Container>
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
