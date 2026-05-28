"use client";

const tags = [
  "ALX Cybersecurity",
  "ALX Data Science",
  "Strand, Cape Town",
  "Building in public",
  "El Roi",
];

export default function About() {
  return (
    <section className="relative z-[1] mx-auto max-w-[1120px] px-8 py-[112px]">
      <div className="grid items-center gap-20 sm:grid-cols-[1fr_1.15fr]">
        <div>
          <div className="mb-[18px] inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
            <span className="block h-px w-5 bg-accent" />
            Who we are
          </div>
          <h2 className="mb-6 font-heading text-[clamp(34px,4.5vw,58px)] font-extrabold leading-[1.05] tracking-[-1.5px] text-text">
            Built in Strand.
            <br />
            Built for Africa.
          </h2>
          <p className="mb-[18px] text-[16px] font-light leading-[1.85] text-muted2">
            Linfy Beacon started because{" "}
            <strong className="font-medium text-text">
              Linford Musiyambodza
            </strong>
            , founder of Linfy Tech Solutions, was building a cold outreach
            agent at 2:38 AM and posted about it on LinkedIn.
          </p>
          <p className="mb-[18px] text-[16px] font-light leading-[1.85] text-muted2">
            By noon the same day, two CTOs had reached out. The agent was never
            supposed to be the product. It became the product.
          </p>
          <p className="mb-[18px] text-[16px] font-light leading-[1.85] text-muted2">
            We are starting in Helderberg. Then the rest of South Africa. Then
            the continent. Small businesses deserve to be found.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="cursor-default rounded-[3px] border border-border px-3.5 py-[5px] font-mono text-[11px] tracking-[0.04em] text-muted2 transition-all hover:border-border-hi hover:text-accent"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[10px] border border-white/[0.09] bg-[#07090d] shadow-[0_40px_100px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.04),inset_0_1px_0_rgba(255,255,255,0.05)]">
          <div className="flex items-center gap-[7px] border-b border-white/[0.06] bg-white/[0.025] px-[18px] py-[14px]">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
            <span className="ml-1.5 font-mono text-[12px] tracking-[0.04em] text-white/25">
              linfy-beacon -- zsh
            </span>
          </div>
          <div className="p-6 font-mono text-[13px] leading-none">
            <div className="mb-1.5 flex items-baseline gap-2">
              <span className="text-accent">$</span>
              <span className="text-[#c8d3e8]">python src/tools/discover.py</span>
            </div>
            <span className="block pb-1 pl-[18px] text-white/22">
              Scanning Helderberg areas...
            </span>
            <span className="block pb-1 pl-[18px] text-white/22">
              Strand: <span className="text-accent2">312 businesses</span>
            </span>
            <span className="block pb-1 pl-[18px] text-white/22">
              Somerset West: <span className="text-accent2">298 businesses</span>
            </span>
            <span className="block pb-1 pl-[18px] text-white/22">
              Gordons Bay: <span className="text-accent2">139 businesses</span>
            </span>
            <span className="block pb-4 pl-[18px] text-white/22">
              Total upserted: <span className="text-accent">749 leads</span>
            </span>

            <div className="mb-1.5 flex items-baseline gap-2">
              <span className="text-accent">$</span>
              <span className="text-[#c8d3e8]">python src/tools/audit.py</span>
            </div>
            <span className="block pb-1 pl-[18px] text-white/22">
              Auditing emailable leads...
            </span>
            <span className="block pb-1 pl-[18px] text-white/22">
              No website: <span className="text-accent2">613 flagged</span>
            </span>
            <span className="block pb-1 pl-[18px] text-white/22">
              Mobile issues: <span className="text-accent2">4 flagged</span>
            </span>
            <span className="block pb-4 pl-[18px] text-white/22">
              Chains skipped: <span className="text-accent2">21 filtered</span>
            </span>

            <div className="mb-1.5 flex items-baseline gap-2">
              <span className="text-accent">$</span>
              <span className="text-[#c8d3e8]">python src/agent.py</span>
            </div>
            <span className="block pb-1 pl-[18px] text-white/22">
              Writing personalized emails...
            </span>
            <span className="block pb-1 pl-[18px] text-white/22">
              Sending via linfytech.co.za...
            </span>
            <span className="block pl-[18px] text-white/22">
              Status: <span className="text-accent">live</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
