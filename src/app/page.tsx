import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import Treatments from "@/components/sections/Treatments";
import JsonLd from "@/components/ui/JsonLd";
import { offers } from "@/lib/content";
import { site } from "@/lib/site";

const ClosedHours = dynamic(() => import("@/components/sections/ClosedHours"));
const Story = dynamic(() => import("@/components/sections/Story"));
const Services = dynamic(() => import("@/components/sections/Services"));
const SelfCheck = dynamic(() => import("@/components/sections/SelfCheck"));
const PilotTeaser = dynamic(() => import("@/components/sections/PilotTeaser"));
const Faq = dynamic(() => import("@/components/sections/Faq"));
const Audit = dynamic(() => import("@/components/sections/Audit"));

const areaServed = ["United Arab Emirates", "United Kingdom"];

const graph = [
  {
    "@type": "ProfessionalService",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    email: site.email,
    description: site.description,
    areaServed,
  },
  ...offers.map((offer) => ({
    "@type": "Service",
    name: offer.name,
    description: offer.summary,
    url: `${site.url}${offer.href}`,
    areaServed,
    provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
  })),
];

export default function HomePage() {
  return (
    <>
      <JsonLd graph={graph} />
      <Hero />
      <Treatments />
      <ClosedHours />
      <Story />
      <Services />
      <SelfCheck />
      <PilotTeaser />
      <Faq />
      <Audit />
    </>
  );
}
