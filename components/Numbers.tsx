"use client";

const stats = [
  { number: "749", label: "leads discovered from open public data" },
  { number: "613", label: "businesses with zero web presence" },
  { number: "72", label: "businesses contacted with personalized emails" },
  { number: "2:38", label: "AM when the build started. Two CTOs reached out by noon." },
];

export default function Numbers() {
  return (
    <section
      id="numbers"
      className="relative z-[1] mx-auto max-w-[1120px] px-8 pb-[112px] pt-0"
    >
      <div className="mb-[18px] inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
        <span className="block h-px w-5 bg-accent" />
        By the numbers
      </div>
      <h2 className="font-heading text-[clamp(34px,4.5vw,58px)] font-extrabold leading-[1.05] tracking-[-1.5px] text-text">
        Real data. Live pipeline.
      </h2>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="group relative overflow-hidden rounded-md border border-border bg-surface p-10 px-7 text-center transition-all hover:-translate-y-1 hover:border-border-hi hover:shadow-[0_16px_48px_rgba(0,0,0,0.4)]"
          >
            <div className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(135deg,#00ff88_0%,#00d4ff_100%)] opacity-0 transition-opacity group-hover:opacity-100" />
            <div
              className="mb-3 font-heading text-[54px] font-extrabold leading-none tracking-[-2.5px]"
              style={{
                background: "linear-gradient(135deg, #00ff88 0%, #00d4ff 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {stat.number}
            </div>
            <div className="text-[13px] font-light leading-[1.55] text-muted2">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
