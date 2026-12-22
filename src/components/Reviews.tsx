import { ExternalLink, Facebook } from "lucide-react";
import { BUSINESS, REVIEWS } from "../data";

function RecommendedBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-3 py-1 text-xs font-semibold text-white">
      <Facebook className="h-3.5 w-3.5 text-brand-lime" aria-hidden="true" />
      Recommended on Facebook
    </span>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="on-light bg-alabaster-200 py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow reveal text-brand-redDark">Customer reviews</p>
            <h2 className="reveal mt-3 text-4xl font-bold leading-[1.05] text-slate-900 sm:text-5xl" style={{ ["--d" as string]: "70ms" }}>Seven reviews. Every one a recommendation.</h2>
          </div>
          <a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" className="reveal group inline-flex items-center gap-4 self-start rounded-2xl bg-ink-900 px-5 py-4 text-white shadow-card transition hover:bg-ink-800 md:self-auto" style={{ ["--d" as string]: "140ms" }}>
            <span>
              <span className="block font-display text-2xl font-bold leading-none text-brand-lime">100% Recommend</span>
              <span className="mt-1.5 block text-sm text-slate-300">7 Verified Facebook Reviews</span>
            </span>
            <ExternalLink className="h-5 w-5 text-brand-lime transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-label="Opens Facebook in a new tab" />
          </a>
        </div>

        <ul className="mt-12 columns-1 gap-5 md:columns-2 lg:columns-3 [&>li]:mb-5 [&>li]:break-inside-avoid">
          {REVIEWS.map((r, i) => (
            <li key={r.name} className="reveal" style={{ ["--d" as string]: `${(i % 3) * 80}ms` }}>
              <figure className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                <span className="pointer-events-none absolute right-5 top-2 select-none font-display text-7xl leading-none text-brand-red/15" aria-hidden="true">&rdquo;</span>
                <RecommendedBadge />
                <blockquote className="mt-4 text-[1.02rem] leading-relaxed text-slate-900">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-ink-900 font-display text-sm font-bold text-brand-lime" aria-hidden="true">{r.name.charAt(0)}</span>
                  <span>
                    <span className="block text-sm font-semibold text-slate-900">{r.name}</span>
                    <span className="block font-mono text-[0.68rem] uppercase tracking-wider text-slate-500">Recommends · Facebook</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="reveal mt-2 text-sm text-slate-650">Reviews reproduced word for word from the Wired Electrical Services <a className="font-semibold underline decoration-brand-red underline-offset-4 hover:text-brand-redDark" href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer">Facebook page</a>.</p>
      </div>
    </section>
  );
}
