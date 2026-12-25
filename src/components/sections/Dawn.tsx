const rows = [
  { hour: "4 am", tone: "bg-[#1D3654] text-white" },
  { hour: "5 am", tone: "bg-[#3A546F] text-white" },
  { hour: "6 am", tone: "bg-[#56708A] text-white" },
  { hour: "7 am", tone: "bg-[#A3B6C5] text-ink" },
  { hour: "8 am", tone: "bg-[#CBD8E1] text-ink" },
] as const;

export default function Dawn() {
  return (
    <div aria-hidden="true">
      {rows.map((row) => (
        <div key={row.hour} className={`h-9 text-[13px] leading-9 tabular-nums sm:h-11 sm:leading-[2.75rem] ${row.tone}`}>
          <div className="mx-auto max-w-6xl px-5 sm:px-8">{row.hour}</div>
        </div>
      ))}
    </div>
  );
}
