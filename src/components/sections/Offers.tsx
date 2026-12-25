import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { offers } from "@/lib/content";

export default function Offers() {
  return (
    <section id="services" className="scroll-mt-16 py-16 sm:py-24">
      <Container>
        <h2 className="max-w-3xl text-section font-semibold">Fix the website, staff the evenings, then grow.</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-mute">
          Three services, in the order most clinics need them. If your website already works, we start with
          the front desk.
        </p>
        <ol className="mt-10 sm:mt-14">
          {offers.map((offer, index) => (
            <li key={offer.id} className="border-t border-ink/25 last:border-b">
              <details open={index === 0} className="group">
                <summary className="grid cursor-pointer grid-cols-[2rem_1fr_2.75rem] items-start gap-x-3 py-6 sm:grid-cols-[4rem_1fr_2.75rem] sm:py-8">
                  <span className="font-display text-item font-semibold text-mute">{index + 1}</span>
                  <span className="grid gap-2 lg:grid-cols-[1fr_1.3fr] lg:gap-10">
                    <h3 className="text-item font-semibold">{offer.name}</h3>
                    <span className="text-base leading-relaxed text-mute sm:text-lg">{offer.summary}</span>
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/40 transition duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-white">
                    <Icon name="plus" />
                  </span>
                </summary>
                <div className="grid animate-open gap-6 pb-9 sm:pl-[4.75rem] sm:pr-14 lg:grid-cols-[1fr_1.3fr] lg:gap-10">
                  <dl className="text-base leading-relaxed">
                    <dt className="font-semibold">Best for</dt>
                    <dd className="mt-1 text-mute">{offer.audience}</dd>
                    <dt className="mt-4 font-semibold">How long</dt>
                    <dd className="mt-1 text-mute">{offer.timeline}</dd>
                  </dl>
                  <ul className="flex flex-col gap-3">
                    {offer.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-base leading-relaxed">
                        <Icon name="check" size={20} className="mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
