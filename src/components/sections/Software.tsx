import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { softwareAdds, softwareKeeps, softwareNotes } from "@/lib/content";

export default function Software() {
  return (
    <section id="software" className="scroll-mt-16 bg-white py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            Keep your booking software. We work inside it.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mute">
            Your diary, patient records and reception routine stay exactly as they are. We add the parts that
            are usually missing.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-[2rem] bg-porcelain p-7 sm:p-10">
              <h3 className="text-2xl font-semibold tracking-tight">Stays exactly as it is</h3>
              <ul className="mt-6 flex flex-col gap-3.5">
                {softwareKeeps.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed">
                    <Icon name="check" size={20} className="mt-0.5 shrink-0 text-mute" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={100} className="h-full">
            <div className="on-ink h-full rounded-[2rem] bg-ink p-7 text-white sm:p-10">
              <h3 className="text-2xl font-semibold tracking-tight">What we add</h3>
              <ul className="mt-6 flex flex-col gap-3.5">
                {softwareAdds.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed">
                    <Icon name="check" size={20} className="mt-0.5 shrink-0 text-gingiva" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-16">
          {softwareNotes.map((note, index) => (
            <Reveal key={note.title} delay={index * 100}>
              <h3 className="text-xl font-semibold tracking-tight">{note.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-mute">{note.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12">
          <ButtonLink href="/book">Check if we work with your software</ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
