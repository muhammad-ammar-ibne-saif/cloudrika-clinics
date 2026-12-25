const steps = [
  { title: "Enquiry", text: "A patient writes on WhatsApp, Instagram or your site.", by: "Patient" },
  { title: "Response", text: "An answer from the information you approved.", by: "Assistant" },
  { title: "Qualification", text: "One or two questions about what they need.", by: "Assistant" },
  { title: "Availability", text: "Free times read from your booking software.", by: "Assistant" },
  { title: "Booking", text: "The visit goes into your diary.", by: "Your software" },
  { title: "Follow-up", text: "A reminder before, and a message if they miss it.", by: "Assistant" },
] as const;

export default function Workflow() {
  return (
    <div className="mt-14 sm:mt-20">
      <h3 className="text-item font-semibold">From enquiry to follow-up</h3>
      <div className="relative mt-8">
        <div aria-hidden="true" className="absolute bottom-6 left-[0.6875rem] top-3 w-0.5 bg-sky-deep lg:bottom-auto lg:left-0 lg:right-[14.5%] lg:h-0.5 lg:w-auto">
          <div className="workflow-line h-full w-full bg-curing" />
        </div>
        <ol className="relative grid gap-7 lg:grid-cols-6 lg:gap-5">
          {steps.map((step) => (
            <li key={step.title} className="pl-10 lg:pl-0">
              <span
                aria-hidden="true"
                className={`absolute left-0 h-6 w-6 rounded-full border-4 border-white lg:static lg:block ${
                  step.title === "Booking" ? "bg-gingiva" : step.by === "Assistant" ? "bg-curing" : "bg-ink"
                }`}
              />
              <p className="text-lg font-semibold leading-tight lg:mt-4">{step.title}</p>
              <p className="mt-1.5 text-base leading-snug text-mute">{step.text}</p>
              <p className="mt-2 text-base font-medium">{step.by}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-10 max-w-3xl border-l-4 border-curing pl-4 text-lg leading-relaxed">
        Your team can read every conversation and take over at any step. Clinical questions always go to a person.
      </p>
    </div>
  );
}
