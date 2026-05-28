"use client";

const items = [
  { text: "749", label: "leads discovered", highlight: true },
  { text: "613", label: "with no website", highlight: true },
  { text: "72", label: "businesses contacted", highlight: true },
  { text: "", label: "Helderberg, Western Cape", highlight: false },
  { text: "", label: "POPIA compliant", highlight: false },
  { text: "2:38 AM", label: "Built at", highlight: true, highlightAfter: true },
];

function TickerItem({ item }: { item: (typeof items)[number] }) {
  return (
    <span className="inline-flex items-center gap-7 px-7 font-mono text-[11px] uppercase tracking-[0.08em] text-muted2">
      {item.highlightAfter ? (
        <>
          {item.label} <span className="text-accent">{item.text}</span>
        </>
      ) : item.highlight ? (
        <>
          <span className="text-accent">{item.text}</span> {item.label}
        </>
      ) : (
        item.label
      )}
      <span className="text-white/10">{"//"}</span>
    </span>
  );
}

export default function Ticker() {
  const track = items.map((item, i) => <TickerItem key={i} item={item} />);

  return (
    <div className="relative z-[1] overflow-hidden border-y border-border bg-white/[0.012] py-[13px]">
      <div className="inline-flex animate-ticker-scroll whitespace-nowrap">
        <div className="flex shrink-0 items-center">{track}</div>
        <div className="flex shrink-0 items-center">{track}</div>
      </div>
    </div>
  );
}
