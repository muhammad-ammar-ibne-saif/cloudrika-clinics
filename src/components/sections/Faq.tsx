import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { faqs } from "@/lib/content";

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 bg-white py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 className="text-section font-semibold">
            Questions clinic owners ask first.
          </h2>
        </div>
        <div>
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-t border-shade last:border-b">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-lg font-semibold sm:text-xl">
                {faq.question}
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-shade transition duration-300 group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-white">
                  <Icon name="plus" size={18} />
                </span>
              </summary>
              <p className="max-w-2xl animate-open pb-6 text-base leading-relaxed text-mute">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
