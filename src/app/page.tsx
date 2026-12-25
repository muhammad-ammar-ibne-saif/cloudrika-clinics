import Audit from "@/components/sections/Audit";
import Dawn from "@/components/sections/Dawn";
import Faq from "@/components/sections/Faq";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Offers from "@/components/sections/Offers";
import Pilot from "@/components/sections/Pilot";
import SelfCheck from "@/components/sections/SelfCheck";
import Software from "@/components/sections/Software";
import { faqs, offers } from "@/lib/content";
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
    ...offers.map((offer) => ({
      "@type": "Service",
      name: offer.name,
      description: offer.summary,
      audience: { "@type": "BusinessAudience", name: "Dental and aesthetic clinics" },
      areaServed: ["United Arab Emirates", "United Kingdom"],
      provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
    })),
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
      <SelfCheck />
      <Dawn />
      <Offers />
      <Software />
      <HowItWorks />
      <Pilot />
      <Faq />
      <Audit />
    </>
  );
}
