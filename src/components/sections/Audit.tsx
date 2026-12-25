import AuditForm from "@/components/forms/AuditForm";
import Container from "@/components/ui/Container";

const covers = [
  "Your website on a phone: speed, treatment pages and booking",
  "Your Google listing and how you appear in search",
  "How enquiries are handled, including after closing",
];

export default function Audit() {
  return (
    <section id="audit" className="scroll-mt-16 border-t border-shade py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="text-section font-semibold">Get three fixes for your clinic, free.</h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-mute">
            We review your clinic the way a patient sees it and send three fixes you can use, with or without
            us.
          </p>
          <h3 className="mt-8 text-lg font-semibold">What we look at</h3>
          <ul className="mt-3 max-w-lg text-base leading-relaxed">
            {covers.map((item) => (
              <li key={item} className="border-t border-ink/20 py-3 last:border-b">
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
