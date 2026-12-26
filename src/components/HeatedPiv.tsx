import { ArrowDown, ArrowLeft } from "lucide-react";
import { PivEnquiryForm } from "./PivEnquiryForm";

const BEFORE_SRC = "/images/Wired-PIV-Man-Before-Possible-After-Background.jpg";
const BREAKFAST_SRC = "/images/Wired-PIV-Man-Breakfast-Background.jpg";
const IMG_W = 1080;
const IMG_H = 1350;

function CreativeFigure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
      <img
        src={src}
        alt={alt}
        width={IMG_W}
        height={IMG_H}
        loading="lazy"
        decoding="async"
        className="h-auto w-full max-w-full object-contain object-center"
        style={{ aspectRatio: `${IMG_W} / ${IMG_H}` }}
      />
      <figcaption className="border-t border-slate-200 px-4 py-3 text-sm leading-relaxed text-slate-700">{caption}</figcaption>
    </figure>
  );
}

export function HeatedPiv({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <main id="main" tabIndex={-1} className="on-light outline-none">
      <div className="noise relative isolate overflow-hidden bg-ink-950 py-14 text-white sm:py-20">
        <div className="grid-bg absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="container-x relative">
          <a href="/" onClick={(e) => { e.preventDefault(); onNavigate("/"); }} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-brand-lime">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
          </a>
          <p className="eyebrow mt-8 text-brand-lime">Ventilation · Isle of Man</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.05] sm:text-5xl">Heated positive input ventilation (PIV) supply and installation</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            For suitable Isle of Man homes, a heated PIV unit brings filtered fresh air into the property. It can help reduce everyday condensation on windows and walls, and tempers the incoming air so it is not as cold as outdoor air in winter.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
            Heated PIV is not room heating. It does not replace your radiators or heating system. It is not a fix for a leak, rising damp, or structural moisture problems — those need a different investigation.
          </p>
          <a
            href="/heated-piv#piv-enquiry"
            onClick={(e) => { e.preventDefault(); onNavigate("/heated-piv#piv-enquiry"); }}
            className="btn btn-primary mt-8 inline-flex w-full max-w-md sm:w-auto"
          >
            Jump to the PIV enquiry form <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="bg-alabaster py-14 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-12">
          <CreativeFigure
            src={BEFORE_SRC}
            alt="Illustrative split-window comparison labelled Possible after, with results vary and not an actual installation disclosures on the image."
            caption="Illustrative comparison only. Results vary. This is not an actual installation or a guarantee of how your home would look."
          />
          <CreativeFigure
            src={BREAKFAST_SRC}
            alt="Illustrative breakfast scene with a disclaimer that it does not show actual customers."
            caption="Illustrative scene only. This does not show actual Wired customers or a real installation in a customer home."
          />
        </div>
        <p className="container-x mt-8 max-w-3xl text-sm leading-relaxed text-slate-650">
          The images above are marketing illustrations. They are shown so you can see the style of creative used on this page; they are not before-and-after photos from a Wired job and should not be read as a promise of results.
        </p>
      </div>

      <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="container-x max-w-3xl">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">What heated PIV does</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-relaxed text-slate-650">
            <li>Introduces a controlled supply of filtered fresh air into the home.</li>
            <li>Can help with everyday condensation in suitable properties when ventilation is part of the answer.</li>
            <li>Heats (tempers) incoming air — it is not a substitute for your existing heating system.</li>
          </ul>
          <p className="mt-6 text-base leading-relaxed text-slate-650">
            Whether PIV is right for your home depends on the property, how it is used, and what is causing the moisture you see. Dan can talk through what you have noticed and whether supply and installation of a heated PIV unit is worth exploring.
          </p>
        </div>
      </section>

      <PivEnquiryForm onNavigate={onNavigate} />
    </main>
  );
}