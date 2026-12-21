export function Spark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      <path d="M36 6 15 37h15l-4 21 23-32H34z" fill="currentColor" />
    </svg>
  );
}

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-ink-800 text-amber-500 ring-1 ring-amber-500/40 shadow-glow">
        <svg viewBox="0 0 44 44" className="absolute inset-0" aria-hidden="true" fill="none">
          <path d="M4 22h7M33 22h7M22 4v6M22 34v6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity=".45" />
          <circle cx="4" cy="22" r="1.6" fill="currentColor" opacity=".6" />
          <circle cx="40" cy="22" r="1.6" fill="currentColor" opacity=".6" />
        </svg>
        <Spark className="relative h-6 w-6" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.35rem] font-bold tracking-[0.14em] ${light ? "text-white" : "text-ink-950"}`}>WIRED</span>
        <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] ${light ? "text-amber-400" : "text-amber-700"}`}>Electrical Services</span>
      </span>
    </span>
  );
}
