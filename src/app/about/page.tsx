import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import JsonLd from "@/components/ui/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "About Cloudrika, the clinic growth partner" },
  description:
    "Cloudrika Technologies builds websites, AI front desks and marketing for dental and aesthetic clinics in the UAE and UK. Who runs it and how we work.",
  alternates: { canonical: "/about" },
};

const principles = [
  { title: "Audit before advice", text: "We look at your website, listing and replies before suggesting anything. If you do not need us, we say so." },
  { title: "Your accounts stay yours", text: "Website, domain, advertising and messaging accounts are in the clinic’s name. You can remove our access whenever you want." },
  { title: "People answer clinical questions", text: "Our assistant works from content you approve and passes anything clinical to your team." },
  { title: "Numbers agreed first", text: "We write down your starting figures before launch, so any change can be checked by both of us." },
] as const;

export default function AboutPage() {
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "Organization",
            name: site.name,
            legalName: site.legalName,
            url: site.url,
            email: site.email,
            logo: `${site.url}/icon.svg`,
            founder: { "@type": "Person", name: site.founder },
          },
        ]}
      />
      <Container className="pb-16 pt-6 sm:pb-24">
        <Breadcrumbs name="About" path="/about" />
        <h1 className="mt-6 max-w-4xl text-hero font-semibold">One small company, working only with clinics.</h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="grid gap-5 text-lg leading-relaxed">
            <p>
              Cloudrika exists because of a simple problem. Clinics close in the evening, and that is when many
              patients have time to look for one. The enquiry arrives, nobody sees it, and by morning the
              patient may have moved on.
            </p>
            <p>
              We build the parts that close that gap: a website that lets people book, a front desk that answers
              when yours cannot, and marketing once both of those work.
            </p>
            <p>
              We chose dental and aesthetic clinics on purpose. The questions, the booking software and the
              advertising rules are particular, and it takes focus to get them right.
            </p>
          </div>
          <div className="self-start border-l-2 border-ink pl-6">
            <h2 className="text-item font-semibold">Who runs it</h2>
            <p className="mt-3 text-base leading-relaxed text-mute">
              Cloudrika was founded by {site.founder}, who leads the work and is your contact for the audit and
              the pilot.
            </p>
            <h2 className="mt-8 text-item font-semibold">Where we are now</h2>
            <p className="mt-3 text-base leading-relaxed text-mute">
              We are new and have no published client results yet. We would rather tell you that than borrow
              somebody else’s logos. The first pilots are how we earn them.
            </p>
          </div>
        </div>
      </Container>
      <section className="bg-sky/60 py-16 sm:py-24">
        <Container>
          <h2 className="text-section font-semibold">How we work</h2>
          <dl className="mt-8 grid gap-x-14 sm:grid-cols-2">
            {principles.map((item) => (
              <div key={item.title} className="border-t border-ink/25 py-6">
                <dt className="text-item font-semibold">{item.title}</dt>
                <dd className="mt-2 max-w-lg text-base leading-relaxed text-mute">{item.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#audit">Get your free clinic audit</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Ask us a question
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
