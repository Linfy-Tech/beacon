export default function Footer() {
  return (
    <footer className="relative z-[1] flex items-center justify-between gap-4 border-t border-border px-[52px] py-9 max-md:flex-col max-md:items-start max-md:px-5">
      <div className="flex items-center gap-3.5">
        <span className="font-heading text-[18px] font-extrabold tracking-[-0.3px] text-text">
          Linfy Beacon
        </span>
        <span className="text-[14px] text-muted">/</span>
        <span className="text-[13px] font-light text-muted2">
          Built by Linfy Tech Solutions, Strand, Cape Town
        </span>
      </div>
      <div className="flex gap-7">
        <a
          href="https://linfytech.co.za"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[12px] tracking-[0.04em] text-muted2 transition-colors hover:text-accent"
        >
          linfytech.co.za
        </a>
        <a
          href="https://github.com/Linfy-Tech/beacon"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[12px] tracking-[0.04em] text-muted2 transition-colors hover:text-accent"
        >
          github.com/Linfy-Tech/beacon
        </a>
      </div>
    </footer>
  );
}
