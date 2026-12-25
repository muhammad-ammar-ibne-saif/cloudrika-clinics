import type { Metadata } from "next";
import Software from "@/components/sections/Software";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Integrations",
  description:
    "Which channels and systems Cloudrika connects for dental and aesthetic clinics, what is built today, what is set up for each clinic and what we must check first.",
  alternates: { canonical: "/integrations" },
};

const groups = [
  {
    status: "Built and tested on this website",
    note: "You can use these today.",
    items: [
      { name: "Booking calendar", text: "Live times in Dubai and London, with double bookings blocked." },
      { name: "Calendar file", text: "Adds a booked call to Google, Apple or Outlook calendars." },
      { name: "Automation webhook", text: "Sends each new request to tools such as n8n." },
    ],
  },
  {
    status: "Set up for each clinic",
    note: "Connected on your own accounts, then tested during your pilot before patients rely on it.",
    items: [
      { name: "WhatsApp", text: "Through the official WhatsApp Business connection." },
      { name: "Instagram", text: "Direct messages, through Meta’s official messaging connection." },
      { name: "Website chat", text: "The same assistant and the same approved answers." },
    ],
  },
  {
    status: "Checked before you commit",
    note: "These depend on what your supplier allows, so we do not list a product until we have connected it.",
    items: [
      { name: "Booking and practice software", text: "Some accept bookings from outside, some only offer a link, some offer neither." },
      { name: "CRM systems", text: "Possible where the system has an open connection and you can grant access." },
      { name: "Shared calendars", text: "An option when your booking software has no connection of its own." },
    ],
  },
] as const;

const questions = [
  "Does it have an API or a public booking link?",
  "Can an outside system write a booking, or only read free times?",
  "Is that included in your plan, or an extra cost?",
  "Who in the clinic can approve access?",
] as const;

export default function IntegrationsPage() {
  return (
    <>
      <Container className="pb-16 pt-6 sm:pb-24">
        <Breadcrumbs name="Integrations" path="/integrations" />
        <h1 className="mt-6 max-w-4xl text-hero font-semibold">What connects, and what we check first.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">
          We separate what exists from what still has to be set up or confirmed, so you know where you stand
          before you sign anything.
        </p>
        <div className="mt-12">
          {groups.map((group) => (
            <section key={group.status} className="grid gap-5 border-t border-ink/25 py-8 last:border-b lg:grid-cols-[1fr_1.7fr] lg:gap-14">
              <div>
                <h2 className="text-item font-semibold">{group.status}</h2>
                <p className="mt-2 max-w-sm text-base leading-relaxed text-mute">{group.note}</p>
              </div>
              <dl>
                {group.items.map((item) => (
                  <div key={item.name} className="grid gap-1 border-t border-ink/15 py-4 first:border-t-0 first:pt-0 sm:grid-cols-[14rem_1fr] sm:gap-6">
                    <dt className="text-base font-semibold">{item.name}</dt>
                    <dd className="text-base leading-relaxed text-mute">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </Container>
      <Software />
      <section className="bg-sky/60 py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-section font-semibold">Four questions to ask your software supplier.</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-mute">
              The answers decide whether bookings can go straight into your diary. We can ask them for you as
              part of the audit.
            </p>
            <ButtonLink href="/#audit" className="mt-6">
              Get your free clinic audit
            </ButtonLink>
          </div>
          <ol className="list-decimal pl-6 text-lg leading-relaxed">
            {questions.map((item) => (
              <li key={item} className="border-b border-ink/20 py-3 pl-2">
                {item}
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
