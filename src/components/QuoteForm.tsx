import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Facebook, Loader2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { BUSINESS, SERVICE_OPTIONS, TOWN_OPTIONS } from "../data";

type Fields = { name: string; phone: string; email: string; town: string; postcode: string; service: string; preferredContact: string; details: string; website: string; consent: boolean };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", phone: "", email: "", town: "", postcode: "", service: "", preferredContact: "Phone", details: "", website: "", consent: false };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (f.phone.replace(/\D/g, "").length < 6) e.phone = "Please enter a phone number Dan can reach you on.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (!f.town) e.town = "Please choose your town or area.";
  if (!f.service) e.service = "Please choose a service, or “Other Electrical Work”.";
  if (f.details.trim().length < 5) e.details = "Please tell Dan a little about the job (at least a few words).";
  if (!f.consent) e.consent = "Please tick to agree to be contacted about your enquiry.";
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

export function QuoteForm({ service, onServiceChange, onNavigate }: { service: string; onServiceChange: (s: string) => void; onNavigate: (href: string) => void }) {
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");

  useEffect(() => { setF((p) => (p.service === service ? p : { ...p, service })); }, [service]);

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
    if (k === "service") onServiceChange(v as string);
  };
  const a11y = (k: keyof Fields) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${String(k)}-err` : undefined }) as const;

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setServerError("");
    const errs = validate(f);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { document.getElementById(`q-${first}`)?.focus(); return; }
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim(), details: f.details.trim() }) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; reference?: string; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong sending your enquiry.");
      setReference(data.reference || "");
      setStatus("done");
      document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      setStatus("idle");
      setServerError(`${err instanceof Error ? err.message : "Something went wrong."} Please call or WhatsApp Dan on ${BUSINESS.phoneDisplay} instead.`);
    }
  };

  const reset = () => { setF({ ...EMPTY, service: "" }); onServiceChange(""); setErrors({}); setStatus("idle"); setReference(""); };

  const contacts = [
    { icon: Phone, label: "Call Dan", value: BUSINESS.phoneDisplay, href: BUSINESS.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: "Message Dan directly", href: BUSINESS.whatsapp, ext: true },
    { icon: Mail, label: "Email", value: BUSINESS.email, href: BUSINESS.emailHref },
    { icon: MapPin, label: "Address", value: BUSINESS.addressShort },
    { icon: Facebook, label: "Facebook", value: "100% recommended · 7 reviews", href: BUSINESS.facebook, ext: true },
  ];

  return (
    <section id="quote" className="noise relative isolate overflow-hidden bg-ink-950 py-20 text-white sm:py-28">
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-x relative grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
        <div>
          <p className="eyebrow reveal text-brand-lime">Get a quote</p>
          <h2 id="quote-heading" tabIndex={-1} className="reveal mt-3 outline-none text-4xl font-bold leading-[1.05] sm:text-5xl" style={{ ["--d" as string]: "70ms" }}>Tell Dan what you need.</h2>
          <p className="reveal mt-5 max-w-md text-lg text-slate-300" style={{ ["--d" as string]: "140ms" }}>Free, no-obligation quotes. Fill in the form, or reach Dan directly by phone, WhatsApp or email using the options below.</p>
          <ul className="mt-8 grid gap-3">
            {contacts.map(({ icon: Icon, label, value, href, ext }, i) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-lime/15 text-brand-lime ring-1 ring-brand-lime/30"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <span className="min-w-0"><span className="block font-mono text-[0.68rem] uppercase tracking-[0.18em] text-slate-400">{label}</span><span className="block truncate font-semibold text-white">{value}</span></span>
                </>
              );
              const cls = "reveal flex items-center gap-4 rounded-2xl bg-white/[0.04] p-3.5 ring-1 ring-white/10 transition";
              return (
                <li key={label} className="reveal" style={{ ["--d" as string]: `${i * 60}ms` }}>
                  {href ? <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${cls} hover:bg-white/[0.08] hover:ring-brand-lime/50`}>{inner}</a> : <div className={cls}>{inner}</div>}
                </li>
              );
            })}
          </ul>
          <div className="reveal mt-6 hidden overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] lg:block" style={{ ["--d" as string]: "260ms" }}>
            <img
              src="/images/sections/wired-quote.webp"
              alt="Clean modern domestic electrical consumer unit with neatly organised circuits and conduit"
              width={720}
              height={900}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] h-auto w-full object-cover object-center"
            />
          </div>
        </div>

        <div className="on-light reveal rounded-3xl bg-white p-6 text-slate-900 shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)] sm:p-9" style={{ ["--d" as string]: "100ms" }}>
          {status === "done" ? (
            <div role="status" className="py-4 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-lime/40 text-brand-limeOlive ring-1 ring-brand-limeDeep/30"><CheckCircle2 className="h-9 w-9" aria-hidden="true" /></span>
              <h3 className="mt-5 text-3xl font-bold">Thanks, enquiry received.</h3>
              <p className="mx-auto mt-3 max-w-sm text-slate-650">Your enquiry has been emailed directly to Dan at Wired Electrical Services, who will be in touch using your preferred contact method. Keep this reference handy:</p>
              <p className="mx-auto mt-5 inline-block rounded-xl bg-ink-900 px-5 py-3 font-mono text-lg font-semibold tracking-wider text-brand-lime">{reference}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a href={BUSINESS.phoneHref} className="btn btn-dark"><Phone className="h-4 w-4 text-brand-lime" aria-hidden="true" />Call Dan</a>
                <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><MessageCircle className="h-4 w-4 text-brand-lime" aria-hidden="true" />WhatsApp Dan</a>
              </div>
              <button type="button" onClick={reset} className="mt-5 min-h-11 rounded-lg px-3 text-sm font-semibold text-slate-650 underline decoration-brand-red underline-offset-4 hover:text-slate-900">Send another enquiry</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="q-name" label="Full name *" error={errors.name}><input id="q-name" name="name" className="field" required aria-required="true" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} {...a11y("name")} /></Field>
                <Field id="q-phone" label="Phone number *" error={errors.phone}><input id="q-phone" name="phone" className="field" required aria-required="true" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} {...a11y("phone")} /></Field>
              </div>
              <Field id="q-email" label="Email address *" error={errors.email}><input id="q-email" name="email" className="field" required aria-required="true" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} {...a11y("email")} /></Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="q-town" label="Town / area *" error={errors.town}><select id="q-town" name="town" className="field" required aria-required="true" value={f.town} onChange={(e) => set("town", e.target.value)} {...a11y("town")}><option value="">Select town / area…</option>{TOWN_OPTIONS.map((t) => <option key={t}>{t}</option>)}</select></Field>
                <Field id="q-postcode" label="Postcode (optional)"><input id="q-postcode" className="field" autoComplete="postal-code" placeholder="e.g. IM2 4NN" value={f.postcode} onChange={(e) => set("postcode", e.target.value)} /></Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="q-service" label="Service *" error={errors.service}>
                  <select id="q-service" name="service" className="field" required aria-required="true" value={f.service} onChange={(e) => set("service", e.target.value)} {...a11y("service")}>
                    <option value="">Select a service…</option>
                    {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </Field>
                <Field id="q-preferredContact" label="Preferred contact"><select id="q-preferredContact" className="field" value={f.preferredContact} onChange={(e) => set("preferredContact", e.target.value)}>{["Phone", "WhatsApp", "Email"].map((c) => <option key={c}>{c}</option>)}</select></Field>
              </div>
              <Field id="q-details" label="Job details *" error={errors.details} hint="What needs doing, and anything useful to know (access, timing, photos you can send later).">
                <textarea id="q-details" name="details" className="field" required aria-required="true" value={f.details} onChange={(e) => set("details", e.target.value)} {...a11y("details")} />
              </Field>

              <div className="hp" aria-hidden="true">
                <label htmlFor="q-website">Website</label>
                <input id="q-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} />
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate-650">
                  <input id="q-consent" name="consent" type="checkbox" required aria-required="true" className="mt-0.5 h-5 w-5 shrink-0 accent-brand-limeDeep" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} {...a11y("consent")} />
                  <span>I agree to be contacted about my enquiry, as set out in the <a href="/privacy" onClick={(e) => { e.preventDefault(); onNavigate("/privacy"); }} className="font-semibold text-slate-900 underline decoration-brand-red underline-offset-4">Privacy Policy</a>.</span>
                </label>
                {errors.consent && <p id="consent-err" role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{errors.consent}</p>}
              </div>

              {serverError && <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-800 ring-1 ring-red-200"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{serverError}</p>}

              <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full !py-4 text-base disabled:cursor-wait disabled:opacity-75">
                {status === "sending" ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />Sending…</> : <><Send className="h-4 w-4" aria-hidden="true" />Request a Free Quote</>}
              </button>
              <p className="text-center text-xs leading-relaxed text-slate-500">Form enquiries are emailed directly to Dan at Wired Electrical Services (wired@manx.net). To reach Dan directly, call or WhatsApp {BUSINESS.phoneDisplay} or email {BUSINESS.email}.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
