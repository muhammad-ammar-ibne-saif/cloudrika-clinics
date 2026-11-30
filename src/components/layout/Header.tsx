import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { navLinks } from "@/lib/content";
import MobileNav from "./MobileNav";
import Wordmark from "./Wordmark";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-shade/70 bg-porcelain/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Wordmark />
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-ink/80 transition hover:text-curing"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="/book" size="sm">
            <span className="sm:hidden">Book audit</span>
            <span className="hidden sm:inline">Book a free audit</span>
          </ButtonLink>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
