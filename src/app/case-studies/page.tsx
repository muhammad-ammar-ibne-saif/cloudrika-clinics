import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { caseStudies } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Cloudrika has no published client results yet. See working demonstrations you can try, and exactly what we will measure and publish from the first clinic pilots.",
  alternates: { canonical: "/case-studies" },
};

const demonstrations = [
  { title: "Front desk conversation", text: "Send a message as a patient, answer the assistant and watch the booking reach the diary. Scripted, with a fictional clinic.", href: "/#how", link: "Try the conversation" },
  { title: "Booking calendar", text: "The calendar on this website is our own work. It shows times in Dubai or London and will not sell the same slot twice.", href: "/book", link: "Open the calendar" },
  { title: "Clinic self-check", text: "Eight questions that score four areas and suggest what to fix first. The scoring is explained next to the result.", href: "/#check", link: "Take the self-check" },
] as const;

const measures = [
  "Time to first reply, during opening hours and after closing",
  "Enquiries received on each channel",
  "Consultations booked, and how many patients attended",
  "Missed visits, and how many were rebooked",
  "What the assistant got wrong and how it was corrected",
] as const;

export default function CaseStudiesPage() {
  return (
    <>
      <Container className="pb-16 pt-6 sm:pb-24">
        <Breadcrumbs name="Case studies" path="/case-studies" />
        <h1 className="mt-6 max-w-4xl text-hero font-semibold">
          {caseStudies.length > 0 ? "What changed for the clinics we work with." : "No client results yet. Here is what you can test."}
        </h1>
        {caseStudies.length > 0 ? (
          <div className="mt-12 grid gap-14">
            {caseStudies.map((study) => (
              <article key={study.clinic} className="border-t border-ink/25 pt-8">
                <h2 className="text-section font-semibold">{study.clinic}</h2>
                <dl className="mt-6 grid gap-6 text-base leading-relaxed sm:grid-cols-2">
                  {(["context", "problem", "solution", "implementation"] as const).map((part) => (
                    <div key={part}>
                      <dt className="text-lg font-semibold first-letter:uppercase">{part}</dt>
                      <dd className="mt-1 text-mute">{study[part]}</dd>
                    </div>
                  ))}
                </dl>
                <table className="mt-8 w-full text-left text-base">
                  <thead>
                    <tr className="border-b border-ink">
                      <th className="py-2">Measure</th>
                      <th className="py-2">Before</th>
                      <th className="py-2">After</th>
                    </tr>
                  </thead>
                  <tbody>
                    {study.outcomes.map((outcome) => (
                      <tr key={outcome.measure} className="border-b border-ink/20">
                        <td className="py-2">{outcome.measure}</td>
                        <td className="py-2">{outcome.before}</td>
                        <td className="py-2">{outcome.after}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {study.quote ? (
                  <blockquote className="mt-8 max-w-2xl text-lg leading-relaxed">
                    <p>{study.quote.text}</p>
                    <footer className="mt-2 text-base text-mute">
                      {study.quote.name}, {study.quote.role}
                    </footer>
                  </blockquote>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">
            We are taking on our first pilot clinics. Until one agrees to publish its numbers, this page shows
            working demonstrations instead of borrowed claims.
          </p>
        )}
        <ul className="mt-12">
          {demonstrations.map((item) => (
            <li key={item.title} className="grid gap-2 border-t border-ink/25 py-6 last:border-b lg:grid-cols-[1fr_1.6fr_auto] lg:items-baseline lg:gap-10">
              <h2 className="text-item font-semibold">{item.title}</h2>
              <p className="max-w-xl text-base leading-relaxed text-mute">{item.text}</p>
              <Link href={item.href} className="inline-flex min-h-11 items-center text-base font-semibold text-curing-deep underline underline-offset-4 transition hover:text-ink">
                {item.link}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
      <section className="bg-sky/60 py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-section font-semibold">What we will publish from each pilot.</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-mute">
              The same measures before and after, checked by the clinic, including the ones that did not improve.
            </p>
            <ButtonLink href="/pilot" className="mt-6">
              See how the pilot works
            </ButtonLink>
          </div>
          <ul className="text-lg leading-relaxed">
            {measures.map((item) => (
              <li key={item} className="border-t border-ink/20 py-3 last:border-b">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
