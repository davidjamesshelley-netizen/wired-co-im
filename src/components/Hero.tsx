import { ArrowRight, Check, MapPin, MessageCircle, Phone, Star, UserRound, Wallet } from "lucide-react";
import { BUSINESS } from "../data";

const METRICS = [
  { icon: Star, big: "100%", label: "Recommended", sub: "7 Facebook Reviews" },
  { icon: MapPin, big: "Douglas", label: "Based, Island-Wide", sub: "Whole Isle of Man" },
  { icon: UserRound, big: "Direct", label: "with Dan", sub: "No call centre, no middleman" },
  { icon: Wallet, big: "Prompt, Tidy,", label: "Fair Pricing", sub: "In customers' own words" },
];

function CircuitBackdrop() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-60" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <g stroke="#BCFA59" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity=".5">
        <path className="trace animate-dash" d="M-20 610h260l40-40h200l50 50h180" />
        <path className="trace animate-dash" d="M1220 190h-220l-40 40H820l-50-50H640" style={{ animationDirection: "reverse" }} />
        <path d="M760 800V690l40-40h160l40-40h200" opacity=".35" />
        <path d="M300 0v80l40 40h140" opacity=".3" />
      </g>
      <g fill="#BCFA59">
        <circle cx="240" cy="610" r="3.5" opacity=".7" /><circle cx="680" cy="620" r="3.5" opacity=".5" />
        <circle cx="1000" cy="190" r="3.5" className="animate-pulseDot" /><circle cx="480" cy="120" r="3" opacity=".4" />
      </g>
    </svg>
  );
}

function ConsumerUnit() {
  const on = [1, 1, 0, 1, 1, 1, 0, 1];
  return (
    <div className="mb-5 rounded-2xl bg-ink-950/70 p-4 ring-1 ring-white/10" aria-hidden="true">
      <div className="flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.2em] text-slate-400">
        <span>Circuit status</span>
        <span className="flex items-center gap-1.5 text-brand-lime"><span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-brand-lime" />Live</span>
      </div>
      <div className="mt-3 grid grid-cols-8 gap-1.5">
        {on.map((v, i) => (
          <div key={i} className="rounded-md bg-ink-800 p-1 ring-1 ring-white/10">
            <div className={`h-9 rounded-[3px] transition-colors ${v ? "bg-gradient-to-b from-brand-lime to-brand-limeDeep" : "bg-ink-600"}`} style={{ marginTop: v ? 0 : "1.1rem", height: v ? "2.25rem" : "1.1rem" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="noise relative isolate overflow-hidden bg-ink-950 pt-[calc(var(--header-h)+2.5rem)] text-white sm:pt-[calc(var(--header-h)+4rem)]">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <CircuitBackdrop />
      <div className="container-x relative grid gap-12 pb-20 sm:pb-28 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:gap-14 lg:pb-32">
        <div>
          <p className="reveal inline-flex max-w-full items-center gap-2.5 rounded-full border border-brand-red/50 bg-brand-red/15 py-1.5 pl-2.5 pr-4 text-[0.8rem] font-medium text-red-50">
            <Star className="h-4 w-4 shrink-0 fill-brand-lime text-brand-lime" aria-hidden="true" />
            <span>100% Recommended on Facebook · Douglas, Isle of Man</span>
          </p>
          <h1 className="reveal mt-6 text-[2.6rem] font-bold leading-[1.02] sm:text-6xl lg:text-[4.4rem]" style={{ ["--d" as string]: "80ms" }}>
            Electrical work done <span className="relative whitespace-nowrap text-brand-lime">right<svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 10" fill="none" aria-hidden="true" preserveAspectRatio="none"><path d="M2 7c40-6 100-6 196-1" stroke="#C82F25" strokeWidth="3" strokeLinecap="round" /></svg></span>, first time, across the Isle&nbsp;of&nbsp;Man.
          </h1>
          <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl" style={{ ["--d" as string]: "160ms" }}>
            Dan at Wired Electrical Services provides high quality electrical works for homes and businesses island-wide. Prompt, tidy and fairly priced, with you dealing directly with the electrician who does the job.
          </p>
          <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ ["--d" as string]: "240ms" }}>
            <a href="#quote" className="btn btn-primary">Request a Free Quote <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            <a href={BUSINESS.phoneHref} className="btn btn-ghost"><Phone className="h-4 w-4 text-brand-lime" aria-hidden="true" />Call {BUSINESS.phoneDisplay}</a>
            <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><MessageCircle className="h-4 w-4 text-brand-lime" aria-hidden="true" />WhatsApp Dan</a>
          </div>
          <ul className="reveal mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400" style={{ ["--d" as string]: "320ms" }}>
            {["Domestic & commercial", "Smart heating & lighting", "Fault finding"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-lime" aria-hidden="true" />{t}</li>
            ))}
          </ul>
        </div>

        <aside aria-label="At a glance" className="reveal relative hidden lg:block" style={{ ["--d" as string]: "200ms" }}>
          <div className="absolute -inset-6 rounded-[2rem] bg-brand-lime/10 blur-3xl" aria-hidden="true" />
          <div className="relative rounded-3xl bg-gradient-to-b from-ink-800 to-ink-900 p-6 shadow-glow ring-1 ring-white/10">
            <figure className="mb-5 overflow-hidden rounded-2xl ring-1 ring-white/10">
              <img
                src="/images/sections/wired-hero.webp"
                alt="Qualified electrician inspecting a modern white residential consumer unit fuse box in a bright hallway"
                width={1200}
                height={675}
                decoding="async"
                className="aspect-[16/9] h-auto w-full object-cover object-center"
              />
            </figure>
            <ConsumerUnit />
            <dl className="grid grid-cols-2 gap-3">
              {METRICS.map(({ icon: Icon, big, label, sub }) => (
                <div key={label} className="rounded-2xl bg-white/[0.035] p-4 ring-1 ring-white/[0.07]">
                  <Icon className="h-5 w-5 text-brand-lime" aria-hidden="true" />
                  <dt className="mt-3 font-display text-xl font-bold leading-tight text-white">{big}</dt>
                  <dd className="text-sm font-semibold text-brand-limeSoft">{label}</dd>
                  <dd className="mt-1 text-xs leading-snug text-slate-400">{sub}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-lime/50 to-transparent" aria-hidden="true" />
    </section>
  );
}
