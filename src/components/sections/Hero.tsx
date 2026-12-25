import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import HeroScene from "@/components/vectors/HeroScene";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-sky to-white">
      <Container className="grid items-center gap-10 pb-14 pt-10 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:py-10">
        <div className="hero-copy">
          <h1 className="text-hero font-semibold">
            <span className="block">Your clinic closes at six.</span>
            <span className="block text-curing">Your patients don’t.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-mute sm:text-xl">
            We answer their messages and book them in, day and night.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#audit">Get your free clinic audit</ButtonLink>
            <ButtonLink href="/#how" variant="outline">
              See how it works
            </ButtonLink>
          </div>
        </div>
        <HeroScene />
      </Container>
    </section>
  );
}
