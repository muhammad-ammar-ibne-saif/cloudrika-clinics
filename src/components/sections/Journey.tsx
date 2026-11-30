import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { stages } from "@/lib/content";

export default function Journey() {
  return (
    <section id="journey" className="scroll-mt-16 border-t border-shade py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <h2 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              Most clinics lose patients after the click, not before it.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-mute">
              Ads and search bring people in. We fix each step between the first search and the accepted
              treatment plan.
            </p>
          </Reveal>
        </div>
        <div className="relative">
          <div aria-hidden="true" className="absolute bottom-3 left-[19px] top-3 w-0.5 bg-shade" />
          <Reveal
            variant="grow"
            className="absolute bottom-3 left-[19px] top-3 w-0.5 bg-curing"
          />
          <ol className="relative">
            {stages.map((stage, index) => (
              <li key={stage.title} className="relative pb-12 pl-16 last:pb-0">
                <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-shade bg-porcelain text-sm font-semibold">
                  {index + 1}
                </span>
                <Reveal>
                  <h3 className="text-2xl font-semibold tracking-tight">{stage.title}</h3>
                  <dl className="mt-4 grid gap-5 text-base leading-relaxed sm:grid-cols-2 sm:gap-8">
                    <div>
                      <dt className="text-sm font-semibold text-gingiva-deep">What goes wrong</dt>
                      <dd className="mt-1 text-mute">{stage.leak}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold text-curing">What we build</dt>
                      <dd className="mt-1">{stage.fix}</dd>
                    </div>
                  </dl>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
