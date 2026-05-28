"use client";

export default function Hero() {
  return (
    <section className="relative z-[1] flex min-h-screen flex-col items-center justify-center px-6 pt-[140px] pb-[100px] text-center">
      <div className="mb-11 inline-flex items-center gap-[10px] rounded-full border border-accent/[0.22] bg-accent/[0.04] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
        <div className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_6px_#00ff88] animate-pulse" />
        Linfy Beacon - Live in Helderberg, South Africa
      </div>

      <h1 className="mx-auto max-w-[950px] font-heading text-[clamp(52px,8.5vw,100px)] font-extrabold leading-[1.0] tracking-[-3.5px] text-text">
        Your business is
        <br />
        invisible online.
        <br />
        <span
          style={{
            background: "linear-gradient(135deg, #00ff88 0%, #00d4ff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          We fix that.
        </span>
      </h1>

      <p className="mx-auto mt-7 max-w-[460px] text-[18px] font-light leading-[1.8] text-muted2">
        Linfy Beacon finds local businesses with no website or an outdated one
        and reaches out with a personalized fix, automatically.
      </p>

      <button
        onClick={() =>
          document.getElementById("audit")?.scrollIntoView({ behavior: "smooth" })
        }
        className="mt-[52px] inline-flex items-center gap-3 rounded-[3px] bg-[linear-gradient(135deg,#00ff88_0%,#00d4ff_100%)] px-[38px] py-[17px] font-body text-[16px] font-medium tracking-[0.01em] text-bg shadow-[0_4px_32px_rgba(0,255,136,0.22),0_0_0_1px_rgba(0,255,136,0.08)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_48px_rgba(0,255,136,0.38),0_0_0_1px_rgba(0,255,136,0.18)]"
      >
        Get a free website audit
        <svg
          className="transition-transform group-hover:translate-x-1"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
        >
          <path
            d="M3.75 9h10.5M9.75 4.5L14.25 9l-4.5 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 animate-bob">
        <div className="h-[40px] w-px bg-gradient-to-b from-accent to-transparent" />
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted2">
          scroll
        </span>
      </div>
    </section>
  );
}
