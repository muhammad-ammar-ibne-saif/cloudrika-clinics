import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { PRIVACY_DRAFT, privacySections } from "@/lib/privacy";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "What Cloudrika collects through this website, why, who sees it and how to have it changed or deleted.",
  alternates: { canonical: "/privacy" },
  robots: { index: !PRIVACY_DRAFT, follow: true },
};

export default function PrivacyPage() {
  return (
    <Container className="pb-24 pt-12 sm:pt-16">
      <h1 className="text-hero font-semibold">Privacy notice</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mute">
        We collect only what you type into our forms, use it to answer you, and email marketing tips only if
        you ask for them.
      </p>
      {PRIVACY_DRAFT ? (
        <p className="mt-6 max-w-2xl rounded-md border border-gingiva-deep bg-white px-4 py-3 text-base font-medium text-gingiva-deep">
          Draft, not yet in force. Lines marked “To confirm” must be completed and the page reviewed by a
          lawyer before launch.
        </p>
      ) : null}
      <div className="mt-12 grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <ul className="grid sm:grid-cols-2 lg:grid-cols-1">
            {privacySections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="flex min-h-11 items-center underline decoration-ink/30 underline-offset-4 transition hover:text-curing-deep hover:decoration-current">
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          {privacySections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-20 border-t border-ink/20 py-8">
              <h2 className="text-item font-semibold">{section.title}</h2>
              {section.items
                .filter((item) => PRIVACY_DRAFT || !item.confirm)
                .map((item) => (
                  <p
                    key={item.text}
                    className={`mt-4 max-w-2xl text-base leading-relaxed ${
                      item.confirm ? "border-l-2 border-gingiva-deep pl-4 text-gingiva-deep" : ""
                    }`}
                  >
                    {item.confirm ? <strong className="font-semibold">To confirm: </strong> : null}
                    {item.text}
                  </p>
                ))}
            </section>
          ))}
        </div>
      </div>
    </Container>
  );
}
