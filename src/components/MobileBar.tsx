import { useEffect, useState } from "react";
import { MessageCircle, Phone, Send } from "lucide-react";
import { BUSINESS } from "../data";

export function MobileBar({ onQuote }: { onQuote: () => void }) {
  const [quoteVisible, setQuoteVisible] = useState(false);

  useEffect(() => {
    const quoteEl = document.getElementById("quote");
    if (!quoteEl || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => setQuoteVisible(entries.some((e) => e.isIntersecting)),
      { threshold: 0.25 },
    );
    io.observe(quoteEl);
    return () => io.disconnect();
  }, []);

  const base = "flex min-h-[3.25rem] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-[0.72rem] font-semibold transition-transform duration-150 active:scale-95";
  return (
    <nav
      aria-label="Quick contact"
      data-motion-sticky-cta="true"
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/95 px-3 pt-2.5 backdrop-blur-xl transition-transform duration-300 lg:hidden ${quoteVisible ? "translate-y-full pointer-events-none" : "translate-y-0"}`}
      style={{ paddingBottom: "max(.6rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-md gap-2">
        <a href={BUSINESS.phoneHref} className={`${base} bg-white/[0.07] text-white`}><Phone className="h-5 w-5 text-brand-lime" aria-hidden="true" />Call</a>
        <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className={`${base} bg-white/[0.07] text-white`}><MessageCircle className="h-5 w-5 text-brand-lime" aria-hidden="true" />WhatsApp</a>
        <button type="button" onClick={onQuote} className={`${base} flex-[1.4] bg-brand-lime text-ink-950`}><Send className="h-5 w-5" aria-hidden="true" />Get a Quote</button>
      </div>
    </nav>
  );
}
