import { ArrowRight } from "lucide-react";
import { SERVICES } from "../data";
import { ServiceIcon } from "./ServiceIcon";

export function Services({ onEnquire }: { onEnquire: (title: string) => void }) {
  return (
    <section id="services" className="on-light relative bg-alabaster py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow reveal text-amber-700">What Dan can do for you</p>
            <h2 className="reveal mt-3 text-4xl font-bold leading-[1.05] text-slate-900 sm:text-5xl" style={{ ["--d" as string]: "70ms" }}>Services, from a single socket to a whole room of light.</h2>
          </div>
          <p className="reveal max-w-sm text-slate-650 lg:pb-2" style={{ ["--d" as string]: "140ms" }}>Pick the closest match and we will pre-fill the quote form. Not listed? Ask anyway, Dan will tell you straight whether he can help.</p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {SERVICES.map((s, i) => (
            <li key={s.id} className="reveal" style={{ ["--d" as string]: `${(i % 4) * 70}ms` }}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-amber-500/60 hover:shadow-[0_28px_50px_-26px_rgba(217,119,6,.55)]">
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-amber-500 to-amber-600 transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink-900 text-amber-500 transition-colors duration-300 group-hover:bg-amber-500 group-hover:text-ink-950"><ServiceIcon kind={s.icon} /></span>
                  <span className="font-mono text-xs font-semibold text-slate-400">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 text-[1.2rem] font-semibold leading-snug text-slate-900">{s.title}</h3>
                <p className="mt-2.5 flex-1 text-[0.95rem] leading-relaxed text-slate-650">{s.blurb}</p>
                {s.tag && <p className="mt-4 inline-flex w-fit items-center rounded-full bg-amber-500/12 px-2.5 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-wider text-amber-700">{s.tag}</p>}
                <button type="button" onClick={() => onEnquire(s.title)} aria-label={`Enquire about ${s.title}`} className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-lg text-[0.95rem] font-semibold text-slate-900 transition-colors hover:text-amber-700">
                  Enquire <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
