import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { navLinks } from "@/lib/content";
import MobileNav from "./MobileNav";
import Wordmark from "./Wordmark";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-sky-deep bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Wordmark />
        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-7">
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
          <ButtonLink href="/#audit" size="sm" className="max-[374px]:hidden">
            <span className="sm:hidden">Free audit</span>
            <span className="hidden sm:inline">Free clinic audit</span>
          </ButtonLink>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
