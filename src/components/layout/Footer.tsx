import Link from "next/link";
import Container from "@/components/ui/Container";
import { navLinks } from "@/lib/content";
import { site } from "@/lib/site";
import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="on-ink bg-ink text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Wordmark light />
          <p className="mt-5 text-base leading-relaxed text-white/70">{site.description}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-sm font-medium text-white/60">Explore</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-base transition hover:text-gingiva">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/book" className="text-base transition hover:text-gingiva">
                Book a free audit
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-medium text-white/60">Talk to us</h2>
          <ul className="mt-4 flex flex-col gap-3 text-base">
            <li>
              <a href={`mailto:${site.email}`} className="transition hover:text-gingiva">
                {site.email}
              </a>
            </li>
            {site.whatsappHref ? (
              <li>
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="transition hover:text-gingiva">
                  WhatsApp us
                </a>
              </li>
            ) : null}
            {/* <li className="text-white/70">Serving {site.markets}</li> */}
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-6 text-sm text-white/60">
          {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
