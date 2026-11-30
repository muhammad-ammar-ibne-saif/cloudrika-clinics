import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { offers } from "@/lib/content";

export default function Offers() {
  return (
    <section id="services" className="scroll-mt-16 bg-white py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            Three services that work as one system.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-mute">
            Most clinics start with the website, add the AI front desk, then grow with marketing. Each is useful
            alone and stronger with the others.
          </p>
        </Reveal>
        <div className="mt-12 sm:mt-16">
          {offers.map((offer, index) => (
            <details key={offer.id} open={index === 0} className="group border-t border-shade last:border-b">
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-7 sm:py-9">
                <span>
                  <span className="block text-2xl font-semibold tracking-tight sm:text-4xl">{offer.name}</span>
                  <span className="mt-2 block max-w-xl text-base text-mute sm:text-lg">{offer.summary}</span>
                </span>
                <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-shade transition duration-300 group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-white">
                  <Icon name="plus" />
                </span>
              </summary>
              <div className="grid animate-open gap-8 pb-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
                <div>
                  <p className="text-sm font-semibold text-curing">Best for</p>
                  <p className="mt-1 text-base leading-relaxed">{offer.audience}</p>
                  <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-porcelain px-4 py-2 text-sm font-medium">
                    <Icon name="clock" size={16} />
                    {offer.timeline}
                  </p>
                </div>
                <ul className="flex flex-col gap-3.5">
                  {offer.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-base leading-relaxed">
                      <Icon name="check" size={20} className="mt-0.5 shrink-0 text-curing" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
