import { buildMonth, type MonthRef } from "@/lib/calendar";
import { keyLabel, monthLabel } from "@/lib/format";
import Icon from "@/components/ui/Icon";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const FEW_LEFT = 3;
const BUSY = 10;
const MODERATE = 5;

type Props = {
  month: MonthRef;
  today: string;
  availability: ReadonlyMap<string, readonly number[]>;
  selected: string | null;
  canPrevious: boolean;
  canNext: boolean;
  onStep: (step: 1 | -1) => void;
  onSelect: (key: string) => void;
};

const dotCount = (count: number): number => (count >= BUSY ? 3 : count >= MODERATE ? 2 : 1);

export default function Calendar({
  month,
  today,
  availability,
  selected,
  canPrevious,
  canNext,
  onStep,
  onSelect,
}: Props) {
  const stepClass =
    "flex h-11 w-11 items-center justify-center rounded-full border border-shade bg-white transition hover:border-curing disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-shade";

  return (
    <div className="rounded-3xl border-2 border-sky-deep bg-white p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <p aria-live="polite" className="text-lg font-semibold">
          {monthLabel(month)}
        </p>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous month" disabled={!canPrevious} onClick={() => onStep(-1)} className={stepClass}>
            <Icon name="left" />
          </button>
          <button type="button" aria-label="Next month" disabled={!canNext} onClick={() => onStep(1)} className={stepClass}>
            <Icon name="right" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 pb-2 text-center text-xs font-medium text-mute sm:gap-1.5">
        {weekdays.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
        {buildMonth(month).map((cell, index) => {
          if (!cell) return <span key={`blank-${index}`} />;

          const count = availability.get(cell.key)?.length ?? 0;
          const isSelected = selected === cell.key;
          const isToday = cell.key === today;
          const open = count > 0;
          const state = isSelected
            ? "animate-pop bg-curing text-white"
            : open
              ? "bg-porcelain hover:bg-curing hover:text-white"
              : "text-ink/30";
          const ring = isToday && !isSelected ? "ring-2 ring-inset ring-curing" : "";
          const dotTone = isSelected ? "bg-white" : count <= FEW_LEFT ? "bg-gingiva-deep" : "bg-curing";

          return (
            <button
              key={cell.key}
              type="button"
              disabled={!open}
              aria-pressed={isSelected}
              aria-label={open ? `${keyLabel(cell.key)}, ${count} times available` : `${keyLabel(cell.key)}, unavailable`}
              onClick={() => onSelect(cell.key)}
              className={`group relative flex aspect-square min-h-11 flex-col items-center justify-center rounded-xl text-base font-medium transition duration-200 disabled:cursor-not-allowed ${state} ${ring}`}
            >
              {cell.day}
              {open ? (
                <span aria-hidden="true" className="absolute bottom-1.5 flex gap-0.5">
                  {Array.from({ length: dotCount(count) }, (_, dot) => (
                    <span key={dot} className={`h-1 w-1 rounded-full ${dotTone} group-hover:bg-white`} />
                  ))}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-mute">
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-curing" />
          Times available
        </li>
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-gingiva-deep" />
          Few times left
        </li>
        <li className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-md ring-2 ring-inset ring-curing" />
          Today
        </li>
      </ul>
    </div>
  );
}
