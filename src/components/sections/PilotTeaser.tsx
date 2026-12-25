import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import Words from "@/motion/Words";
import Reveal from "@/motion/Reveal";

const stops = ["Audit", "Build", "Go live", "Review", "Decide"] as const;

export default function PilotTeaser() {
  return (
    <section id="pilot" className="scroll-mt-16 bg-sky/60 py-16 sm:py-24">
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <Words text="Try it for 30 days." />
            <p className="mt-3 max-w-xl text-lg text-mute">
              We’re new, so founding clinics pay a reduced setup fee and help us earn our first case studies.
            </p>
          </div>
          <ButtonLink href="/pilot" variant="outline">
            See the pilot
          </ButtonLink>
        </Reveal>
        <ol className="relative mt-12 grid grid-cols-5">
          <li aria-hidden="true" className="absolute left-[10%] right-[10%] top-[0.6875rem] h-1 list-none rounded-full bg-sky-deep sm:top-[1.125rem]">
            <span className="pilot-line block h-full origin-left rounded-full bg-curing" />
          </li>
          {stops.map((stop, index) => (
            <li key={stop} className="relative text-center">
              <Reveal delay={0.15 + index * 0.14}>
                <span
                  aria-hidden="true"
                  className={`mx-auto block h-6 w-6 rounded-full border-[5px] border-white sm:h-10 sm:w-10 sm:border-8 ${
                    index === stops.length - 1 ? "bg-gingiva" : "bg-curing"
                  }`}
                />
                <span className="mt-2 block text-sm font-semibold sm:mt-3 sm:text-xl">{stop}</span>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
