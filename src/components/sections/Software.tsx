import Container from "@/components/ui/Container";
import { softwareAdds, softwareKeeps, softwareNotes } from "@/lib/content";

export default function Software() {
  return (
    <section id="software" className="scroll-mt-16 bg-white py-16 sm:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <h2 className="text-section font-semibold">Keep your booking software. We work inside it.</h2>
          <p className="max-w-lg text-lg leading-relaxed text-mute lg:self-end">
            Your diary, patient records and reception routine stay as they are. We add the parts that are
            usually missing.
          </p>
        </div>
        <div className="mt-10 grid overflow-hidden rounded-3xl border-2 border-sky-deep sm:mt-14 lg:grid-cols-[1fr_1.25fr]">
          <div className="bg-white p-6 sm:p-10">
            <h3 className="text-item font-semibold">What stays</h3>
            <ul className="mt-5 text-base leading-relaxed">
              {softwareKeeps.map((item) => (
                <li key={item} className="border-t border-shade py-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-sky p-6 sm:p-10">
            <h3 className="text-item font-semibold">What the assistant adds</h3>
            <ul className="mt-5 text-base leading-relaxed">
              {softwareAdds.map((item) => (
                <li key={item} className="border-t border-sky-deep py-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <dl className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.25fr]">
          {softwareNotes.map((note) => (
            <div key={note.title} className="max-w-xl lg:pr-8">
              <dt className="text-lg font-semibold">{note.title}</dt>
              <dd className="mt-2 text-base leading-relaxed text-mute">{note.text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
