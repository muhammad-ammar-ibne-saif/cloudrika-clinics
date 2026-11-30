import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import ChatDemo from "./ChatDemo";

export default function Hero() {
  return (
    <section className="overflow-hidden pb-20 pt-10 sm:pb-28 sm:pt-16">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
        <div>
          <h1 className="text-[2.75rem] font-bold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[3.5rem] xl:text-[3.75rem]">
            <span className="block text-balance">Your clinic closes at six.</span>
            <span className="block text-balance">Your patients don’t.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute sm:text-xl">
            We build the website, the AI assistant and the marketing that fill your diary. The assistant
            answers WhatsApp, Instagram and website enquiries around the clock and books them into the
            software you already use, for dental and aesthetic clinics in the UAE and UK.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/book">Book a free audit</ButtonLink>
            <ButtonLink href="/#journey" variant="outline">
              See where enquiries get lost
            </ButtonLink>
          </div>
        </div>
        <ChatDemo />
      </Container>
    </section>
  );
}
