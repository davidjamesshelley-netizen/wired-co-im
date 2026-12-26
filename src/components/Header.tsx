import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "../data";
import { Logo } from "./Logo";

const LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#why-wired", label: "Why Dan" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#areas", label: "Areas" },
  { href: "/#faq", label: "FAQ" },
];

export function Header({ onNavigate, solid = false, quoteCtaHref = "/#quote" }: { onNavigate: (href: string) => void; solid?: boolean; quoteCtaHref?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(href);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid || scrolled || open ? "bg-ink-950 shadow-[0_1px_0_rgba(255,255,255,.08),0_8px_24px_-12px_rgba(0,0,0,.6)]" : "bg-transparent"}`} style={{ height: "var(--header-h)" }}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-lime focus:px-4 focus:py-2 focus:font-semibold focus:text-ink-950">Skip to content</a>
      <div className="container-x flex h-full items-center justify-between gap-4">
        <a href="/" onClick={(e) => go(e, "/")} aria-label="Wired Electrical Services, home" className="inline-flex min-h-11 items-center"><Logo /></a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className="group relative rounded-lg px-3.5 py-2 text-[0.93rem] font-medium text-slate-300 transition-colors hover:text-white">
              {l.label}
              <span className="absolute inset-x-3.5 -bottom-0.5 h-px origin-left scale-x-0 bg-brand-lime transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a href={BUSINESS.phoneHref} className="hidden items-center gap-2 rounded-lg px-3 py-2 font-mono text-[0.9rem] font-semibold text-white transition-colors hover:text-brand-lime md:inline-flex">
            <Phone className="h-4 w-4 text-brand-lime" aria-hidden="true" />
            {BUSINESS.phoneDisplay}
          </a>
          <a href={quoteCtaHref} onClick={(e) => go(e, quoteCtaHref)} className="btn btn-primary hidden !min-h-11 !px-5 sm:inline-flex">Get a Quote</a>
          <button ref={toggleRef} type="button" className="grid h-11 w-11 place-items-center rounded-xl text-white ring-1 ring-white/15 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((v) => !v)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 bottom-0 z-50 overflow-y-auto border-t border-white/10 bg-ink-950 px-5 pb-10 pt-4 lg:hidden" style={{ top: "var(--header-h)", backgroundColor: "#0B1117" }}>
          <nav aria-label="Mobile" className="flex flex-col">
            {LINKS.map((l, i) => (
              <a key={l.href} ref={i === 0 ? firstLinkRef : undefined} href={l.href} onClick={(e) => go(e, l.href)} className="flex items-baseline gap-4 border-b border-white/10 py-5 font-display text-3xl font-semibold text-white">
                <span className="font-mono text-xs text-brand-redSoft">0{i + 1}</span>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 grid gap-3">
            <a href={quoteCtaHref} onClick={(e) => go(e, quoteCtaHref)} className="btn btn-primary">Get a Free Quote</a>
            <a href={BUSINESS.phoneHref} className="btn btn-ghost font-mono">Call {BUSINESS.phoneDisplay}</a>
          </div>
        </div>
      )}
    </header>
  );
}
