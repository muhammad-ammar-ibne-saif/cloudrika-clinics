import Link from "next/link";
import Container from "@/components/ui/Container";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import Wordmark from "./Wordmark";

const pages = [
  { label: "About", href: "/about" },
  { label: "Integrations", href: "/integrations" },
  { label: "Pilot", href: "/pilot" },
  { label: "Questions", href: "/faq" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Book your audit call", href: "/book" },
  { label: "Contact", href: "/contact" },
] as const;

const linkClass = "inline-flex min-h-11 items-center text-base transition hover:text-curing sm:min-h-9";

export default function Footer() {
  const social = [
    { label: "WhatsApp", href: site.whatsappHref },
    { label: "LinkedIn", href: site.linkedinHref },
  ].filter((item) => item.href);

  return (
    <footer className="border-t border-sky-deep bg-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.1fr_0.9fr_1fr] lg:gap-8">
        <div className="max-w-sm">
          <Wordmark />
          <p className="mt-4 text-base leading-relaxed text-mute">{site.description}</p>
        </div>
        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="text-base font-semibold">
            Services
          </h2>
          <ul className="mt-3 flex flex-col">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/${service.slug}`} className={linkClass}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-company">
          <h2 id="footer-company" className="text-base font-semibold">
            Company
          </h2>
          <ul className="mt-3 flex flex-col">
            {pages.map((page) => (
              <li key={page.href}>
                <Link href={page.href} className={linkClass}>
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-base font-semibold">Talk to us</h2>
          <ul className="mt-3 flex flex-col">
            <li>
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </li>
            {social.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-base leading-relaxed text-mute">For clinics in {site.markets}.</p>
        </div>
      </Container>
      <div className="border-t border-sky-deep">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 py-4 text-sm text-mute">
          <p>
            {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <Link href="/privacy" className="flex min-h-11 items-center underline underline-offset-4 transition hover:text-curing">
            Privacy notice
          </Link>
        </Container>
      </div>
    </footer>
  );
}
