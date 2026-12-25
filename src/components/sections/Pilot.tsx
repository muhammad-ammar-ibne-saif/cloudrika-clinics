import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { pilotWeeks } from "@/lib/content";

const DAYS = 7;

const rows = [
  ...pilotWeeks.map((week, index) => ({ ...week, first: index * DAYS + 1, count: DAYS })),
  {
    title: "Decide",
    text: "Continue monthly, change the setup or stop.",
    first: pilotWeeks.length * DAYS + 1,
    count: 2,
  },
];

const get = ["A reduced setup fee", "Priority support for the full 30 days", "One report with your numbers"];

const ask = [
  "Permission to publish the results as a case study",
  "One named contact who can approve answers within a day",
];

export default function Pilot() {
  return (
    <section id="pilot" className="scroll-mt-16 pb-20 pt-6 sm:pb-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h1 className="text-hero font-semibold">Try it for 30 days before you commit.</h1>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-mute">
            We are new and have no published case studies yet. The founding pilot is how we earn them, with a
            small number of clinics in Dubai, Abu Dhabi and the UK.
          </p>
          <div className="mt-8 grid gap-6 text-base leading-relaxed sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <h2 className="text-lg font-semibold">What you get</h2>
              <ul className="mt-2 list-disc pl-5 text-mute">
                {get.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-semibold">What we ask</h2>
              <ul className="mt-2 list-disc pl-5 text-mute">
                {ask.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <ButtonLink href="/#audit" className="mt-8">
            Get your free clinic audit
          </ButtonLink>
        </div>
        <ol className="self-start rounded-3xl bg-sky/70 p-5 sm:p-8">
          {rows.map((row) => (
            <li
              key={row.title}
              className="grid gap-3 border-t border-shade py-5 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[15.75rem_1fr] sm:gap-7"
            >
              <div>
                <p className="sr-only">
                  Days {row.first} to {row.first + row.count - 1}
                </p>
                <div aria-hidden="true" className="grid grid-cols-7 gap-1">
                  {Array.from({ length: row.count }, (_, day) => (
                    <span
                      key={day}
                      className="flex h-9 items-center justify-center rounded-lg bg-white text-sm tabular-nums"
                    >
                      {row.first + day}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="text-lg font-semibold leading-snug">{row.title}</h2>
                <p className="mt-1 text-base leading-relaxed text-mute">{row.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
