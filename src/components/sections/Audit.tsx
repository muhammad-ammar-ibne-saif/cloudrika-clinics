import AuditForm from "@/components/forms/AuditForm";
import Container from "@/components/ui/Container";
import LogoMark from "@/components/ui/LogoMark";
import Words from "@/motion/Words";

const covers = ["Your website", "Your Google listing", "Your replies after closing"] as const;

export default function Audit() {
  return (
    <section id="audit" className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-white to-sky py-16 sm:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <LogoMark size={88} className="mb-7 hidden lg:inline-block" />
          <Words text="Three fixes for your clinic, free." />
          <ul className="mt-6 grid gap-3 text-lg">
            {covers.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
                  <circle cx="12" cy="12" r="12" className="fill-curing" />
                  <path d="M7 12.5l3.5 3.5L17 8.5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <AuditForm />
      </Container>
    </section>
  );
}
