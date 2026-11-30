import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { treatments } from "@/lib/content";

export default function Treatments() {
  return (
    <section id="treatments" className="scroll-mt-16 py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            Built around the treatments that fill your diary.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-mute">
            Every campaign starts from the question a patient asks first, so the website and the assistant
            already know the answer.
          </p>
        </Reveal>
        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {treatments.map((treatment, index) => (
            <li key={treatment.name} className="group">
              <Reveal delay={index * 70} className="h-full">
                <article
                  className={`relative flex h-full min-h-[22rem] flex-col rounded-t-[999px] rounded-b-2xl px-4 pb-6 pt-14 transition duration-300 hover:-translate-y-2 hover:bg-ink hover:text-white sm:px-5 ${treatment.tint}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-5 h-3 w-3 -translate-x-1/2 rounded-full bg-porcelain"
                  />
                  <p className="text-sm text-mute transition group-hover:text-white/70">{treatment.group}</p>
                  <h3 className="mt-1 text-xl font-semibold leading-tight tracking-tight">{treatment.name}</h3>
                  <p className="mt-5 text-sm font-medium text-curing transition group-hover:text-curing-light">
                    Patients ask
                  </p>
                  <p className="mt-1 text-[15px] leading-snug">{treatment.ask}</p>
                  <p className="mt-auto pt-5 text-sm leading-snug text-mute transition group-hover:text-white/80">
                    {treatment.angle}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
