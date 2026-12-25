import { MapPin } from "lucide-react";
import { AREAS, BUSINESS } from "../data";

export function Areas() {
  return (
    <section id="areas" className="on-light bg-alabaster py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow reveal text-brand-redDark">Service area</p>
          <h2 className="reveal mt-3 text-4xl font-bold leading-[1.05] text-slate-900 sm:text-5xl" style={{ ["--d" as string]: "70ms" }}>Based in Douglas. Working across the whole Island.</h2>
          <p className="reveal mt-5 max-w-lg text-lg leading-relaxed text-slate-650" style={{ ["--d" as string]: "140ms" }}>Wired Electrical Services is based at {BUSINESS.addressShort} and serves the entire Isle of Man, from Ramsey in the north to Port Erin in the south, and everywhere in between.</p>
          <p className="reveal mt-6 inline-flex items-center gap-2 rounded-xl bg-ink-900 px-4 py-3 text-sm text-white" style={{ ["--d" as string]: "200ms" }}><MapPin className="h-4 w-4 text-brand-lime" aria-hidden="true" />{BUSINESS.address}</p>
        </div>
        <div className="reveal overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card" style={{ ["--d" as string]: "120ms" }}>
          <img
            src="/images/sections/wired-areas.webp"
            alt="Coastal residential street of painted terraced houses overlooking a calm bay on the Isle of Man"
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] h-auto w-full border-b border-slate-200 object-cover object-center"
          />
          <div className="p-6 sm:p-8">
          <ul className="flex flex-wrap gap-2.5">
            {AREAS.map((a) => (
              <li key={a} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-alabaster px-4 py-2 text-[0.95rem] font-medium text-slate-900 transition hover:border-brand-limeDeep hover:bg-brand-lime/25">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-red" aria-hidden="true" />{a}
              </li>
            ))}
            <li className="inline-flex items-center rounded-full bg-ink-900 px-4 py-2 text-[0.95rem] font-medium text-brand-lime">…and surrounding areas</li>
          </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
