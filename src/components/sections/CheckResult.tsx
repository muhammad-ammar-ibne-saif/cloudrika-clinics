import { Button } from "@/components/ui/button";
import { offers } from "@/lib/content";
import { checks, type scoreAnswers } from "@/lib/diagnostic";

type Props = { result: ReturnType<typeof scoreAnswers>; onReview: () => void; onRestart: () => void; onAudit: () => void };

export default function CheckResult({ result, onReview, onRestart, onAudit }: Props) {
  const offer = offers.find((item) => item.id === result.startWith);
  const link = "min-h-11 text-base font-medium underline underline-offset-4 transition hover:text-curing-deep";

  return (
    <div className="grid animate-rise gap-10 pt-2 sm:pr-8 lg:grid-cols-2 lg:gap-16">
      <div>
        <h3 className="text-section font-semibold text-curing">
          {result.overall} <span className="text-item">out of 100</span>
        </h3>
        <p className="mt-2 text-base leading-relaxed text-mute">
          {result.inPlace} of {checks.length} checks in place. Each one counts equally. The score reflects your
          own answers and does not compare you with other clinics.
        </p>
        <dl className="mt-6">
          {result.areas.map(({ area, done, total, score }) => (
            <div key={area} className="border-t border-sky-deep py-3">
              <div className="flex justify-between gap-4 text-base">
                <dt className="font-medium">{area}</dt>
                <dd className="tabular-nums">
                  {done} of {total} in place
                </dd>
              </div>
              <div aria-hidden="true" className="mt-2 h-2 overflow-hidden rounded-full bg-sky">
                <div className="h-full origin-left animate-fill rounded-full bg-curing" style={{ width: `${score}%` }} />
              </div>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h3 className="text-item font-semibold">
          {result.weakest ? `Weakest area: ${result.weakest}` : "No clear gap in your answers"}
        </h3>
        {result.actions.length > 0 ? (
          <>
            <p className="mt-4 text-base font-semibold">
              {result.actions.length === 1 ? "Fix this first, with or without us" : "Fix these first, with or without us"}
            </p>
            <ol className="mt-2 list-decimal space-y-2 pl-5 text-base leading-relaxed">
              {result.actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ol>
          </>
        ) : null}
        <p className="mt-5 text-base leading-relaxed text-mute">
          {result.weakest
            ? `If you want help, we would start with: ${offer?.name}. The free audit checks your real website, listing and enquiry handling, and finds what eight questions cannot.`
            : "If your diary still has room, patient growth is the step to look at. The free audit checks the parts you cannot see from inside."}
        </p>
        <Button onClick={onAudit} className="mt-6 w-full sm:w-auto">
          Get your free clinic audit
        </Button>
        <div className="mt-4 flex gap-6">
          <button type="button" className={link} onClick={onReview}>
            Review my answers
          </button>
          <button type="button" className={link} onClick={onRestart}>
            Start again
          </button>
        </div>
      </div>
    </div>
  );
}
