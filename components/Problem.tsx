"use client";

const stats = [
  {
    number: "613",
    label: "businesses in Helderberg alone have no website. Invisible to anyone searching online.",
  },
  {
    number: "72%",
    label: "of customers research a business online before visiting. Without a website, most never find you.",
  },
  {
    number: "0",
    label: "of those 613 businesses know what they are losing each month. Nobody showed them the gap.",
  },
];

export default function Problem() {
  return (
    <section className="relative z-[1] mx-auto max-w-[1120px] px-8 py-[112px]">
      <div className="mb-14 grid items-start gap-[72px] sm:grid-cols-2">
        <div>
          <div className="mb-[18px] inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
            <span className="block h-px w-5 bg-accent" />
            The problem
          </div>
          <h2 className="font-heading text-[clamp(34px,4.5vw,58px)] font-extrabold leading-[1.05] tracking-[-1.5px] text-text">
            Most local businesses don&apos;t exist online.
          </h2>
        </div>
        <p className="pt-2 text-[17px] font-light leading-[1.85] text-muted2">
          Hundreds of restaurants, retailers, and service providers in Helderberg
          have zero web presence. They lose customers every day to competitors
          who show up on Google. Nobody has told them what they are losing.
          Until now.
        </p>
      </div>

      <div className="grid sm:grid-cols-3">
        {stats.map((stat, i) => (
          <div
            key={stat.number}
            className={`group relative cursor-default overflow-hidden border border-border bg-[#060a0f] p-[52px_40px] transition-colors hover:bg-accent/[0.015] ${
              i < 2 ? "border-r-0 sm:border-r-0" : ""
            }`}
          >
            <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[linear-gradient(135deg,#00ff88_0%,#00d4ff_100%)] transition-transform duration-400 ease-out group-hover:scale-x-100" />
            <div
              className="mb-[18px] font-heading text-[68px] font-extrabold leading-none tracking-[-3px]"
              style={{
                background: "linear-gradient(135deg, #00ff88 0%, #00d4ff 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {stat.number}
            </div>
            <p className="text-[14px] font-light leading-[1.7] text-muted2">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
