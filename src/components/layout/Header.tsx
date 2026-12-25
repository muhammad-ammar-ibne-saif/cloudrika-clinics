import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { navLinks } from "@/lib/content";
import MobileNav from "./MobileNav";
import Wordmark from "./Wordmark";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 on-ink border-b border-white/15 bg-ink text-white">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Wordmark light />
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-white/80 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="/#audit" size="sm" className="!h-11 max-[359px]:hidden">
            <span className="sm:hidden">Free audit</span>
            <span className="hidden sm:inline">Get a free audit</span>
          </ButtonLink>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
