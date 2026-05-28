"use client";

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between border-b border-white/[0.045] bg-[rgba(3,5,7,0.75)] px-[52px] py-4 backdrop-blur-[24px] max-md:px-5">
      <div className="flex items-center gap-1.5 font-heading text-[20px] font-extrabold tracking-[-0.3px] text-text">
        Linfy&nbsp;<span className="text-accent">Beacon</span>
        <div className="mb-[10px] h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#00ff88,0_0_16px_rgba(0,255,136,0.4)] animate-glow-pulse" />
      </div>

      <div className="flex items-center gap-9 max-md:hidden">
        <a
          href="#how"
          className="text-[14px] font-normal tracking-[0.01em] text-muted2 transition-colors hover:text-text"
        >
          How it works
        </a>
        <a
          href="#numbers"
          className="text-[14px] font-normal tracking-[0.01em] text-muted2 transition-colors hover:text-text"
        >
          Results
        </a>
      </div>

      <button
        onClick={() =>
          document.getElementById("audit")?.scrollIntoView({ behavior: "smooth" })
        }
        className="rounded-[3px] bg-accent px-[22px] py-2.5 font-body text-[14px] font-medium tracking-[0.01em] text-bg shadow-[0_0_20px_rgba(0,255,136,0.15)] transition-all hover:-translate-y-px hover:shadow-[0_0_32px_rgba(0,255,136,0.35)]"
      >
        Get a free audit
      </button>
    </nav>
  );
}
