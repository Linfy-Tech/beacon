"use client";

const steps = [
  {
    num: "01 / DISCOVER",
    title: "Discover",
    description:
      "We scan public business directories using open data. No scraping, no proxies. 749 Helderberg businesses found using OpenStreetMap data alone.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M15 15L19.5 19.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "02 / AUDIT",
    title: "Audit",
    description:
      "Each business is scored on SSL, mobile readiness, copyright freshness, and Google visibility. No website means a score of 5. That score becomes the email.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="3" y="3" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M7 11l3 3 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: "03 / REACH OUT",
    title: "Reach Out",
    description:
      "A personalized email names the business, their area, and their exact gap. Under 150 words. One ask: a 15-minute chat. POPIA compliant with unsubscribe.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M3 8.5l8 5.5 8-5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="3" y="6" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative z-[1] mx-auto max-w-[1120px] px-8 py-[112px]">
      <div className="mb-[18px] inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
        <span className="block h-px w-5 bg-accent" />
        How it works
      </div>
      <h2 className="font-heading text-[clamp(34px,4.5vw,58px)] font-extrabold leading-[1.05] tracking-[-1.5px] text-text">
        Three steps. Fully automated.
      </h2>

      <div className="mt-14 grid gap-5 sm:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.num}
            className="group relative overflow-hidden rounded-md border border-border bg-surface p-10 px-8 transition-all hover:-translate-y-[5px] hover:border-border-hi hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_0_1px_rgba(0,255,136,0.08)]"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(0,255,136,0.07) 0%, transparent 65%)" }} />
            <div className="mb-7 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {step.num}
            </div>
            <div className="mb-6 flex h-[46px] w-[46px] items-center justify-center rounded-[4px] border border-border bg-accent/[0.04] text-accent transition-all group-hover:border-border-hi group-hover:bg-accent/[0.08] group-hover:shadow-[0_0_20px_rgba(0,255,136,0.1)]">
              {step.icon}
            </div>
            <h3 className="mb-3 font-heading text-[22px] font-bold tracking-[-0.4px] text-text">
              {step.title}
            </h3>
            <p className="text-[14px] font-light leading-[1.75] text-muted2">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
