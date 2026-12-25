import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { BUSINESS } from "../data";

type Fields = { name: string; town: string; phone: string; email: string; details: string; website: string; consent: boolean };
type Errors = Partial<Record<keyof Fields | "contact", string>>;

const EMPTY: Fields = { name: "", town: "", phone: "", email: "", details: "", website: "", consent: false };
const CONTACT_ERR_ID = "piv-contact-err";

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 1) e.name = "Please enter your name.";
  if (f.town.trim().length < 2) e.town = "Please enter your town or postcode.";
  const phoneOk = f.phone.replace(/\D/g, "").length >= 6;
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim());
  if (!phoneOk && !emailOk) e.contact = "Please enter a phone number or email address (at least one).";
  else if (f.email.trim() && !emailOk) e.email = "Please enter a valid email address.";
  if (!f.consent) e.consent = "Please agree so Dan can contact you about your enquiry.";
  return e;
}

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-900">{label}</label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{error}</p>}
    </div>
  );
}

export function PivEnquiryForm({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    setErrors((p) => ({ ...p, [k]: undefined, contact: undefined }));
  };
  const inputA11y = (inputId: string, k: keyof Fields) => {
    const fieldErr = errors[k];
    const contactErr = !!errors.contact && (k === "phone" || k === "email");
    const invalid = !!(fieldErr || contactErr);
    let describedBy: string | undefined;
    if (fieldErr) describedBy = `${inputId}-err`;
    else if (contactErr) describedBy = CONTACT_ERR_ID;
    return { "aria-invalid": invalid ? true : undefined, "aria-describedby": describedBy } as const;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setServerError("");
    const errs = validate(f);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      const focusId = first === "contact" ? "piv-phone" : first === "consent" ? "piv-consent" : `piv-${first}`;
      document.getElementById(focusId)?.focus();
      return;
    }
    setStatus("sending");
    const preferredContact = f.email.trim() && f.phone.replace(/\D/g, "").length >= 6 ? "Phone or email" : f.email.trim() ? "Email" : "Phone";
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "heated-piv",
          name: f.name.trim(),
          town: f.town.trim(),
          phone: f.phone.trim(),
          email: f.email.trim(),
          details: f.details.trim(),
          service: "Heated PIV enquiry",
          preferredContact,
          consent: f.consent,
          website: f.website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; reference?: string; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong sending your enquiry.");
      setReference(data.reference || "");
      setStatus("done");
      document.getElementById("piv-enquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      setStatus("idle");
      setServerError(`${err instanceof Error ? err.message : "Something went wrong."} Please call or WhatsApp Dan on ${BUSINESS.phoneDisplay} instead.`);
    }
  };

  const reset = () => { setF(EMPTY); setErrors({}); setStatus("idle"); setReference(""); setServerError(""); };

  return (
    <section id="piv-enquiry" className="on-light scroll-mt-24 border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="container-x max-w-xl">
        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Ask for a heated PIV quote</h2>
        <p className="mt-3 text-base leading-relaxed text-slate-650">Send a short enquiry. Dan at Wired Electrical Services will reply using the phone number or email you provide.</p>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-alabaster p-6 shadow-card sm:p-8">
          {status === "done" ? (
            <div role="status" className="text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-lime/40 text-brand-limeOlive ring-1 ring-brand-limeDeep/30"><CheckCircle2 className="h-8 w-8" aria-hidden="true" /></span>
              <h3 className="mt-4 text-2xl font-bold text-slate-900">Thanks — enquiry received.</h3>
              <p className="mx-auto mt-2 max-w-sm text-slate-650">Your message has been emailed to Dan. Reference:</p>
              <p className="mx-auto mt-4 inline-block rounded-xl bg-ink-900 px-4 py-2.5 font-mono text-base font-semibold tracking-wider text-brand-lime">{reference}</p>
              <button type="button" onClick={reset} className="mt-6 min-h-11 text-sm font-semibold text-slate-650 underline decoration-brand-red underline-offset-4 hover:text-slate-900">Send another enquiry</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5">
              <Field id="piv-name" label="Name *" error={errors.name}>
                <input id="piv-name" name="name" className="field" required autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} {...inputA11y("piv-name", "name")} />
              </Field>
              <Field id="piv-town" label="Town or postcode *" error={errors.town}>
                <input id="piv-town" name="town" className="field" required autoComplete="address-level2" placeholder="e.g. Douglas or IM2 4NN" value={f.town} onChange={(e) => set("town", e.target.value)} {...inputA11y("piv-town", "town")} />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="piv-phone" label="Phone" error={errors.phone} hint="Phone or email — at least one required.">
                  <input id="piv-phone" name="phone" className="field" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} {...inputA11y("piv-phone", "phone")} />
                </Field>
                <Field id="piv-email" label="Email" error={errors.email}>
                  <input id="piv-email" name="email" className="field" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} {...inputA11y("piv-email", "email")} />
                </Field>
              </div>
              {errors.contact && (
                <p id={CONTACT_ERR_ID} role="alert" aria-live="polite" className="-mt-2 flex items-start gap-1.5 text-sm font-medium text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {errors.contact}
                </p>
              )}
              <Field id="piv-details" label="Short description (optional)" hint="e.g. where you notice condensation, property type, any questions.">
                <textarea id="piv-details" name="details" className="field !min-h-[5.5rem]" value={f.details} onChange={(e) => set("details", e.target.value)} />
              </Field>
              <div className="hp" aria-hidden="true">
                <label htmlFor="piv-website">Website</label>
                <input id="piv-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} />
              </div>
              <div>
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate-650">
                  <input id="piv-consent" name="consent" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-brand-limeDeep" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? "piv-consent-err" : undefined} />
                  <span>I agree to be contacted about this enquiry, as set out in the <a href="/privacy" onClick={(e) => { e.preventDefault(); onNavigate("/privacy"); }} className="font-semibold text-slate-900 underline decoration-brand-red underline-offset-4">Privacy Policy</a>.</span>
                </label>
                {errors.consent && <p id="piv-consent-err" role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{errors.consent}</p>}
              </div>
              {serverError && <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-800 ring-1 ring-red-200"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{serverError}</p>}
              <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full !py-4 text-base disabled:cursor-wait disabled:opacity-75">
                {status === "sending" ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />Sending…</> : <><Send className="h-4 w-4" aria-hidden="true" />Ask for a heated PIV quote</>}
              </button>
              <p className="text-center text-xs leading-relaxed text-slate-500">Enquiries are emailed only to Dan at Wired Electrical Services ({BUSINESS.email}).</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}