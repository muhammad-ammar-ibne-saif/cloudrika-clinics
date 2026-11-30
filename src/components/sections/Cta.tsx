import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function Cta() {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <Reveal className="rounded-[2rem] bg-curing px-6 py-14 text-white sm:px-12 sm:py-20">
          <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
            See where your clinic loses enquiries.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            Book a 30 minute call. Beforehand we review your website, search listing and how fast your clinic
            answers an enquiry after hours, then show you three fixes you can make whether or not you work
            with us.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/book" variant="light">
              Book a free audit
            </ButtonLink>
            <ButtonLink
              href="/contact"
              className="border border-white/40 text-white hover:border-white hover:bg-white hover:text-ink"
            >
              Send us a message
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
