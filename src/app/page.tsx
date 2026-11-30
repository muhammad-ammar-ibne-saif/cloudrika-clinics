import Cta from "@/components/sections/Cta";
import Faq from "@/components/sections/Faq";
import Hero from "@/components/sections/Hero";
import Journey from "@/components/sections/Journey";
import Offers from "@/components/sections/Offers";
import Pilot from "@/components/sections/Pilot";
import Treatments from "@/components/sections/Treatments";
import { faqs } from "@/lib/content";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      email: site.email,
      description: site.description,
      areaServed: ["United Arab Emirates", "United Kingdom"],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Journey />
      <Offers />
      <Treatments />
      <Pilot />
      <Faq />
      <Cta />
    </>
  );
}
