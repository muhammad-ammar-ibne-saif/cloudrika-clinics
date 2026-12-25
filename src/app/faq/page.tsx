import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import FaqList from "@/components/ui/FaqList";
import JsonLd from "@/components/ui/JsonLd";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Questions clinic owners ask",
  description:
    "Answers about booking software, medical advice, Arabic, pricing, results, patient data and who owns the accounts when a clinic works with Cloudrika.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <Container className="pb-24 pt-6">
      <JsonLd
        graph={[
          {
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
        ]}
      />
      <Breadcrumbs name="Questions" path="/faq" />
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h1 className="text-hero font-semibold">Questions clinic owners ask.</h1>
          <ButtonLink href="/contact" variant="outline" className="mt-7">
            Ask another one
          </ButtonLink>
        </div>
        <FaqList items={faqs} />
      </div>
    </Container>
  );
}
