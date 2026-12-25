import { Clock, HandHeart, PoundSterling, Sparkles } from "lucide-react";
import { PILLARS, STEPS } from "../data";

const ICONS = [Clock, Sparkles, PoundSterling, HandHeart];

export function Why() {
  return (
    <section id="why-wired" className="noise relative isolate overflow-hidden bg-ink-950 py-20 text-white sm:py-28">
      <div className="grid-bg absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-12">
          <div className="max-w-2xl">
            <p className="eyebrow reveal text-brand-lime">Why choose Dan</p>
            <h2 className="reveal mt-3 text-4xl font-bold leading-[1.05] sm:text-5xl" style={{ ["--d" as string]: "70ms" }}>The kind of electrician you&rsquo;re glad you called.</h2>
            <p className="reveal mt-5 text-lg text-slate-300" style={{ ["--d" as string]: "140ms" }}>We didn&rsquo;t write these four promises. They come from what Dan&rsquo;s customers keep saying.</p>
          </div>
          <figure className="reveal overflow-hidden rounded-2xl ring-1 ring-white/15" style={{ ["--d" as string]: "160ms" }}>
            <img
              src="/images/sections/wired-why-dan.webp"
              alt="Organised electrician tool bag with insulated screwdrivers and copper cable laid neatly on a clean dust sheet"
              width={1080}
              height={720}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] h-auto w-full object-cover object-center"
            />
          </figure>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {PILLARS.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <li key={p.title} className="reveal" style={{ ["--d" as string]: `${i * 80}ms` }}>
                <div className="group h-full rounded-2xl bg-gradient-to-b from-ink-800 to-ink-900 p-7 ring-1 ring-white/10 transition duration-300 hover:ring-brand-lime/50">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-lime/15 text-brand-lime ring-1 ring-brand-lime/30"><Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" /></span>
                    <h3 className="text-xl font-semibold leading-snug">{p.title}</h3>
                  </div>
                  <p className="mt-4 leading-relaxed text-slate-300">{p.text}</p>
                  <p className="mt-5 border-l-2 border-brand-red pl-3 font-mono text-[0.78rem] text-slate-200">&ldquo;{p.quote}&rdquo;<span className="ml-2 text-slate-500">· Facebook review</span></p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="reveal mt-16">
          <p className="eyebrow text-slate-400">How it works</p>
          <ol className="relative mt-6 grid gap-4 md:grid-cols-3 md:gap-0">
            <span className="absolute left-0 right-0 top-[2.1rem] hidden h-px bg-gradient-to-r from-brand-lime/0 via-brand-lime/60 to-brand-lime/0 md:block" aria-hidden="true" />
            {STEPS.map((s) => (
              <li key={s.n} className="relative rounded-2xl bg-white/[0.03] p-6 ring-1 ring-white/10 md:mx-2 md:bg-transparent md:ring-0">
                <span className="relative z-10 grid h-[3.2rem] w-[3.2rem] place-items-center rounded-full bg-ink-950 font-mono text-sm font-semibold text-brand-lime ring-1 ring-brand-lime/60">{s.n}</span>
                <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-slate-300">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
