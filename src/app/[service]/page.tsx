import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CostCalculator from "@/components/sections/CostCalculator";
import FrontDeskDemo from "@/components/sections/FrontDeskDemo";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import FaqList from "@/components/ui/FaqList";
import JsonLd from "@/components/ui/JsonLd";
import Workflow from "@/components/sections/Workflow";
import ServiceArt from "@/components/vectors/ServiceArt";
import { offers } from "@/lib/content";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => services.map(({ slug }) => ({ service: slug }));

const find = async (params: Props["params"]) => {
  const { service: slug } = await params;
  return services.find((service) => service.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await find(params);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = await find(params);
  if (!service) notFound();

  const offer = offers.find((item) => item.id === service.offer);
  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "Service",
            name: service.name,
            description: service.description,
            url: `${site.url}/${service.slug}`,
            areaServed: ["United Arab Emirates", "United Kingdom"],
            provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
          },
          {
            "@type": "FAQPage",
            mainEntity: service.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
        ]}
      />
      <Container className="pt-6">
        <Breadcrumbs name={service.name} path={`/${service.slug}`} />
        <div className="grid gap-10 pb-14 pt-4 sm:pb-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <h1 className="text-hero font-semibold">{service.heading}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">{service.intro}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <ButtonLink href="/#audit">Get your free clinic audit</ButtonLink>
              {offer ? <p className="text-base text-mute">{offer.timeline}</p> : null}
            </div>
          </div>
          <ServiceArt id={service.offer} className="self-center rounded-3xl bg-sky/70 p-5" />
        </div>
      </Container>
      <section className="bg-sky/60 py-16 sm:py-20">
        <Container className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 className="text-section font-semibold">{service.problem.title}</h2>
          <div className="grid gap-4 text-lg leading-relaxed text-ink/90">
            {service.problem.text.map((text) => (
              <p key={text} className="max-w-2xl">
                {text}
              </p>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-16 sm:py-24">
        <Container>
          <h2 className="max-w-3xl text-section font-semibold">{service.points.title}</h2>
          <dl className="mt-10 grid gap-x-14 sm:grid-cols-2">
            {service.points.items.map((point) => (
              <div key={point.title} className="border-t border-ink/25 py-6">
                <dt className="text-item font-semibold">{point.title}</dt>
                <dd className="mt-2 max-w-lg text-base leading-relaxed text-mute">{point.text}</dd>
              </div>
            ))}
          </dl>
          {service.extra === "demo" ? (
            <div className="mt-12">
              <p className="mb-5 max-w-2xl text-lg leading-relaxed">
                Try it as a patient. This is a scripted sample with a fictional clinic, and no real appointment is made.
              </p>
              <FrontDeskDemo />
              <Workflow />
            </div>
          ) : null}
          {service.extra === "calculator" ? (
            <div className="mt-12">
              <CostCalculator />
            </div>
          ) : null}
        </Container>
      </section>
      <section className="bg-sky/60 py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="text-item font-semibold">{service.limits.title}</h2>
            <ul className="mt-4 text-base leading-relaxed">
              {service.limits.items.map((item) => (
                <li key={item} className="border-t border-ink/20 py-3 last:border-b">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-item font-semibold">Questions about this service</h2>
            <FaqList items={service.faqs} />
          </div>
        </Container>
      </section>
      <section className="py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <div>
            <h2 className="text-section font-semibold">Start with three fixes, free.</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-mute">
              We review your clinic the way a patient sees it and send three fixes you can use, with or without us.
            </p>
            <ButtonLink href="/#audit" className="mt-6">
              Get your free clinic audit
            </ButtonLink>
          </div>
          <nav aria-labelledby="related">
            <h3 id="related" className="text-lg font-semibold">
              Related services
            </h3>
            <ul className="mt-2">
              {others.map((item) => (
                <li key={item.slug} className="border-t border-ink/20 last:border-b">
                  <Link href={`/${item.slug}`} className="flex min-h-12 items-center text-base font-medium transition hover:text-curing-deep">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>
    </>
  );
}
