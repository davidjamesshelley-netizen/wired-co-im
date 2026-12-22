import { MessageCircle, Phone, Send } from "lucide-react";
import { BUSINESS } from "../data";

export function MobileBar({ onQuote }: { onQuote: () => void }) {
  const base = "flex min-h-[3.25rem] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-[0.72rem] font-semibold";
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/95 px-3 pt-2.5 backdrop-blur-xl lg:hidden" style={{ paddingBottom: "max(.6rem, env(safe-area-inset-bottom))" }}>
      <div className="mx-auto flex max-w-md gap-2">
        <a href={BUSINESS.phoneHref} className={`${base} bg-white/[0.07] text-white`}><Phone className="h-5 w-5 text-brand-lime" aria-hidden="true" />Call</a>
        <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className={`${base} bg-white/[0.07] text-white`}><MessageCircle className="h-5 w-5 text-brand-lime" aria-hidden="true" />WhatsApp</a>
        <button type="button" onClick={onQuote} className={`${base} flex-[1.4] bg-brand-lime text-ink-950`}><Send className="h-5 w-5" aria-hidden="true" />Get a Quote</button>
      </div>
    </nav>
  );
}
