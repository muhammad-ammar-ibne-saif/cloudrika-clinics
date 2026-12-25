import Container from "@/components/ui/Container";
import { howSteps } from "@/lib/content";

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 py-16 sm:py-24">
      <Container>
        <h2 className="max-w-3xl text-section font-semibold">One message at 11:40 pm, followed to the end.</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-mute">
          This is a sample. Sara and Dr. Rana are fictional. Dark rows happen while the clinic is closed.
        </p>
      </Container>
      <ol className="mt-10 sm:mt-14">
        {howSteps.map((step) => (
          <li
            key={step.title}
            className={step.night ? "border-t border-white/20 bg-ink text-white" : "border-t border-shade bg-white last:border-b"}
          >
            <Container className="grid gap-4 py-7 md:grid-cols-[9rem_1fr] md:gap-8 lg:grid-cols-[9rem_1.25fr_1fr] lg:gap-12 lg:py-9">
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
    </section>
  );
}
