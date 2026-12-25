import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "../data";
import { ServiceIcon } from "./ServiceIcon";

type CategoryId = "all" | "lighting" | "smart-ev" | "power-safety";

const CATEGORIES: { id: CategoryId; label: string; ids?: string[] }[] = [
  { id: "all", label: "All services" },
  { id: "lighting", label: "Lighting", ids: ["ceiling-lighting", "led-lighting", "outdoor-lighting", "loft-lighting"] },
  { id: "smart-ev", label: "Smart & EV", ids: ["smart-thermostat", "ev-charger", "piv", "ring-doorbell"] },
  { id: "power-safety", label: "Power & Safety", ids: ["sockets-switches", "fault-finding", "renovation-electrics", "safety-maintenance"] },
];

const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  "smart-thermostat": {
    src: "/images/sections/wired-svc-thermostat.webp",
    alt: "Modern smart heating thermostat mounted neatly on a bright plaster hallway wall",
  },
  "ceiling-lighting": {
    src: "/images/sections/wired-svc-lighting.webp",
    alt: "Recessed warm LED ceiling downlights and minimalist pendant light over a dining table",
  },
  "outdoor-lighting": {
    src: "/images/sections/wired-svc-outdoor.webp",
    alt: "Warm exterior wall up-and-down lights and low path lighting illuminating a house entrance at dusk",
  },
  "sockets-switches": {
    src: "/images/sections/wired-svc-sockets.webp",
    alt: "Brushed-steel UK wall socket with USB ports and matching dimmer switch flush-mounted on a clean wall",
  },
  "renovation-electrics": {
    src: "/images/sections/wired-svc-renovation.webp",
    alt: "Renovated modern kitchen with under-cabinet warm LED strip lighting, recessed spots and brushed-steel sockets",
  },
  "ev-charger": {
    src: "/images/sections/wired-svc-ev.webp",
    alt: "Compact matte-black home EV wall charger mounted on a residential driveway wall beside a parked electric car",
  },
};

export function Services({ onEnquire, onNavigate }: { onEnquire: (title: string) => void; onNavigate: (href: string) => void }) {
  const [activeCat, setActiveCat] = useState<CategoryId>("all");

  const visibleServices = useMemo(() => {
    const cat = CATEGORIES.find((c) => c.id === activeCat);
    if (!cat || !cat.ids) return SERVICES;
    return SERVICES.filter((s) => cat.ids!.includes(s.id));
  }, [activeCat]);
  return (
    <section id="services" className="on-light relative bg-alabaster py-20 sm:py-28">
      <div className="container-x">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0 max-w-2xl">
            <p className="eyebrow reveal text-brand-redDark">What Dan can do for you</p>
            <h2 className="reveal mt-3 text-4xl font-bold leading-[1.05] text-slate-900 sm:text-5xl" style={{ ["--d" as string]: "70ms" }}>Electrical services in Douglas and across the Isle of Man</h2>
            <p className="reveal mt-5 text-lg leading-relaxed text-slate-650" style={{ ["--d" as string]: "140ms" }}>Wired Electrical Services is based in Douglas and takes enquiries for home electrical work across the Isle of Man, including Onchan, Peel, Ramsey and Castletown. Replacing kitchen downlights, planning a room upgrade or trying to work out why a circuit keeps tripping? Tell Wired what needs doing and where the property is.</p>
            <p className="reveal mt-4 text-base leading-relaxed text-slate-650" style={{ ["--d" as string]: "180ms" }}>Based in Douglas. For work elsewhere on the Isle of Man, include your town or postcode when you get in touch.</p>
            <a href="#quote" className="btn btn-primary reveal mt-7 max-w-full whitespace-normal text-center" style={{ ["--d" as string]: "220ms" }}>
              Request a quote <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
          <figure className="reveal min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card" style={{ ["--d" as string]: "120ms" }}>
            <picture>
              <source type="image/webp" srcSet="/images/services-illustration-900.webp 900w, /images/services-illustration.webp 1599w" sizes="(min-width: 1024px) 36rem, calc(100vw - 2.5rem)" />
              <img
                src="/images/services-illustration.jpg"
                alt="Stylised cutaway of a home with ceiling lights, a wall thermostat, a socket and an outdoor light."
                width={1599}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] h-auto w-full object-cover object-center lg:aspect-auto"
              />
            </picture>
            <figcaption className="border-t border-slate-200 px-4 py-3 text-sm leading-relaxed text-slate-650">AI-generated illustration. It does not depict a Wired project.</figcaption>
          </figure>
        </div>

        <div role="group" aria-label="Filter electrical services" className="mt-10 flex flex-wrap items-center gap-2.5">
          {CATEGORIES.map((cat) => {
            const count = cat.ids ? SERVICES.filter((s) => cat.ids!.includes(s.id)).length : SERVICES.length;
            const selected = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveCat(cat.id)}
                className={`wired-filter-pill inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${
                  selected
                    ? "border-ink-900 bg-ink-900 text-brand-lime shadow-sm"
                    : "border-slate-300 bg-white text-slate-800 hover:border-ink-900 hover:text-ink-950"
                }`}
              >
                <span>{cat.label}</span>
                <span className={`rounded-full px-2 py-0.5 font-mono text-[0.72rem] ${selected ? "bg-brand-lime/15 text-brand-lime" : "bg-slate-100 text-slate-600"}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {visibleServices.map((s, i) => (
            <li key={s.id} className="min-w-0">
              <article className="wired-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:border-brand-limeDeep/50 hover:shadow-[0_28px_50px_-26px_rgba(77,124,15,.5)]">
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-brand-lime to-brand-red transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink-900 text-brand-lime transition-colors duration-300 group-hover:bg-brand-lime group-hover:text-ink-950"><ServiceIcon kind={s.icon} /></span>
                  <span className="font-mono text-xs font-semibold text-slate-400">{String(i + 1).padStart(2, "0")}</span>
                </div>
                {SERVICE_IMAGES[s.id] && (
                  <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-alabaster">
                    <img
                      src={SERVICE_IMAGES[s.id].src}
                      alt={SERVICE_IMAGES[s.id].alt}
                      width={960}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] h-auto w-full object-cover object-center"
                    />
                  </div>
                )}
                <h3 className="mt-5 text-[1.2rem] font-semibold leading-snug text-slate-900">{s.title}</h3>
                <p className="mt-2.5 flex-1 text-[0.95rem] leading-relaxed text-slate-650">{s.blurb}</p>
                {s.id === "piv" && (
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-slate-650">
                    <a
                      href="/heated-piv"
                      onClick={(e) => { e.preventDefault(); onNavigate("/heated-piv"); }}
                      className="font-semibold text-brand-redDark underline decoration-brand-red/40 underline-offset-4 transition hover:text-brand-red hover:decoration-brand-red"
                    >
                      Heated PIV supply and installation
                    </a>
                    <span className="text-slate-500"> — plain-language guide and enquiry form.</span>
                  </p>
                )}
                <button type="button" onClick={() => onEnquire(s.title)} aria-label={`Enquire about ${s.title}`} className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-lg text-[0.95rem] font-semibold text-slate-900 transition-colors hover:text-brand-redDark">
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
