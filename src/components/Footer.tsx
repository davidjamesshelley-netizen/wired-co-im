import { Facebook, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "../data";
import { Logo } from "./Logo";
import { openCookiePreferences } from "./CookieBanner";

const QUICK = [["Services", "/#services"], ["Why Dan", "/#why-wired"], ["Reviews", "/#reviews"], ["Areas", "/#areas"], ["FAQ", "/#faq"], ["Get a Quote", "/#quote"]];

export function Footer({ onNavigate }: { onNavigate: (href: string) => void }) {
  const link = "inline-flex min-h-11 items-center text-slate-300 transition-colors hover:text-brand-lime";
  return (
    <footer className="bg-ink-950 pt-16 text-slate-300">
      <div className="container-x grid gap-12 pb-12 md:grid-cols-[1.3fr_.7fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm leading-relaxed">Electrical Services on the Isle of Man providing high quality electrical works.</p>
          <a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl px-4 font-semibold text-white ring-1 ring-white/15 transition hover:ring-brand-lime/60"><Facebook className="h-4 w-4 text-brand-lime" aria-hidden="true" />Find us on Facebook</a>
        </div>
        <nav aria-label="Footer">
          <h2 className="eyebrow text-brand-lime">Quick links</h2>
          <ul className="mt-4">
            {QUICK.map(([l, h]) => <li key={h}><a href={h} onClick={(e) => { e.preventDefault(); onNavigate(h); }} className={link}>{l}</a></li>)}
            <li><a href="/privacy" onClick={(e) => { e.preventDefault(); onNavigate("/privacy"); }} className={link}>Privacy Policy</a></li>
            <li><button type="button" onClick={openCookiePreferences} className={link}>Cookie preferences</button></li>
          </ul>
        </nav>
        <div>
          <h2 className="eyebrow text-brand-lime">Contact Dan</h2>
          <ul className="mt-4 space-y-1">
            <li><a href={BUSINESS.phoneHref} className={`${link} gap-3 font-mono`}><Phone className="h-4 w-4 text-brand-lime" aria-hidden="true" />{BUSINESS.phoneDisplay}</a></li>
            <li><a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className={`${link} gap-3`}><MessageCircle className="h-4 w-4 text-brand-lime" aria-hidden="true" />WhatsApp</a></li>
            <li><a href={BUSINESS.emailHref} className={`${link} gap-3`}><Mail className="h-4 w-4 text-brand-lime" aria-hidden="true" />{BUSINESS.email}</a></li>
            <li className="flex items-start gap-3 py-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" aria-hidden="true" /><span>{BUSINESS.address}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-slate-400 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Wired Electrical Services. All rights reserved.</p>
          <p>Douglas, Isle of Man</p>
        </div>
      </div>
    </footer>
  );
}
