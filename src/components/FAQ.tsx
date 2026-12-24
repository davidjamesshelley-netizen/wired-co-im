import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { FAQS } from "../data";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = FAQS.length - 1;
    const map: Record<string, number> = { ArrowDown: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last };
    if (e.key in map) {
      e.preventDefault();
      btns.current[map[e.key]]?.focus();
    }
  };

  return (
    <section id="faq" className="on-light bg-alabaster-200 py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow reveal text-brand-redDark">FAQ</p>
          <h2 className="reveal mt-3 text-4xl font-bold leading-[1.05] text-slate-900 sm:text-5xl" style={{ ["--d" as string]: "70ms" }}>Good questions, straight answers.</h2>
          <p className="reveal mt-5 text-lg text-slate-650" style={{ ["--d" as string]: "140ms" }}>Something else on your mind? Call or message Dan and ask.</p>
        </div>
        <div className="reveal divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button ref={(el) => { btns.current[i] = el; }} type="button" id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`} onClick={() => setOpen(isOpen ? null : i)} onKeyDown={(e) => onKey(e, i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-[1.1rem] font-semibold text-slate-900 transition-colors hover:bg-alabaster sm:px-8 sm:text-[1.2rem]">
                    <span>{f.q}</span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-brand-lime text-ink-950" : "bg-ink-900 text-brand-lime"}`}><Plus className="h-4 w-4" aria-hidden="true" /></span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className={`wired-faq-panel px-6 pb-6 text-[1.02rem] leading-relaxed text-slate-650 sm:px-8 ${isOpen ? "opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1.5"}`}>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
