import type { Metadata } from "next";
import ContactForm from "@/components/forms/ContactForm";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your clinic and what you want more patients for. We reply within one working day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container className="grid gap-12 pb-24 pt-12 sm:pt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div>
        <h1 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
          Tell us about your clinic.
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-mute">
          Share what you want more patients for and where enquiries slip away. We reply within one working
          day.
        </p>
        <ul className="mt-10 flex flex-col gap-4 text-base">
          <li className="flex items-center gap-3">
            <Icon name="mail" className="text-curing" />
            <a href={`mailto:${site.email}`} className="transition hover:text-curing">
              {site.email}
            </a>
          </li>
          {site.whatsappHref ? (
            <li className="flex items-center gap-3">
              <Icon name="chat" className="text-curing" />
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="transition hover:text-curing">
                Message us on WhatsApp
              </a>
            </li>
          ) : null}
          <li className="flex items-center gap-3 text-mute">
            <Icon name="clock" className="text-curing" />
            For clinics in {site.markets}
          </li>
        </ul>
      </div>
      <ContactForm />
    </Container>
  );
}
