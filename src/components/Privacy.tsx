import { ArrowLeft } from "lucide-react";
import { BUSINESS } from "../data";

export function Privacy({ onNavigate }: { onNavigate: (href: string) => void }) {
  const h = "mt-10 text-2xl font-bold text-slate-900";
  const p = "mt-3 leading-relaxed text-slate-650";
  return (
    <main id="main" tabIndex={-1} className="outline-none on-light bg-alabaster pb-24 pt-[calc(var(--header-h)+3rem)]">
      <div className="container-x max-w-3xl">
        <a href="/" onClick={(e) => { e.preventDefault(); onNavigate("/"); }} className="inline-flex min-h-11 items-center gap-2 font-semibold text-slate-900 hover:text-amber-700"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to home</a>
        <p className="eyebrow mt-6 text-amber-700">Legal</p>
        <h1 className="mt-2 text-4xl font-bold text-slate-900 sm:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-slate-500">Last updated: December 2026</p>

        <h2 className={h}>Who we are</h2>
        <p className={p}>Wired Electrical Services (&ldquo;we&rdquo;, &ldquo;Dan&rdquo;) is an electrical services business based at {BUSINESS.address}. You can contact Dan directly at <a className="font-semibold underline decoration-amber-600 underline-offset-4" href={BUSINESS.emailHref}>{BUSINESS.email}</a> or on {BUSINESS.phoneDisplay}.</p>

        <h2 className={h}>What we collect</h2>
        <p className={p}>When you use the quote form we collect the details you enter: your name, phone number, email address, town, optional postcode, the service you are interested in, your preferred contact method and the job details you write. We also receive basic technical information needed to deliver and protect the form (for example, to prevent spam).</p>

        <h2 className={h}>How we use it</h2>
        <p className={p}>We use your details only to respond to your enquiry, to provide a quote and, if you go ahead, to carry out the work. We do not sell your data and we do not use it for unrelated marketing.</p>

        <h2 className={h}>Who sees it</h2>
        <p className={p}>Quote-form enquiries submitted on wired.co.im are received by the wired.co.im site operator and enquiry desk (David Shelley) via Resend, a transactional email provider. The enquiry desk handles your enquiry and forwards it to Wired Electrical Services (Dan) so that it can be answered. The website is hosted on Cloudflare. These providers process data only to deliver the service. We do not otherwise share your details with third parties unless the law requires it.</p>
        <p className={p}>If you would rather contact Dan directly, call or WhatsApp <a className="font-semibold underline decoration-amber-600 underline-offset-4" href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a> or email <a className="font-semibold underline decoration-amber-600 underline-offset-4" href={BUSINESS.emailHref}>{BUSINESS.email}</a>. Calls, WhatsApp messages and emails go to Wired Electrical Services, not through the website.</p>

        <h2 className={h}>Legal basis and retention</h2>
        <p className={p}>We process your details because you asked us to contact you (consent) and to take steps at your request before a contract. We keep enquiries only as long as needed to deal with them and for reasonable business and legal record-keeping, then delete them.</p>

        <h2 className={h}>Cookies and local storage</h2>
        <p className={p}>This site stores one item in your browser (local storage) to remember your cookie choice. We do not use advertising cookies. Analytics storage remains denied unless you choose &ldquo;Accept&rdquo;, and the site is set up to respect that choice (Google Consent Mode v2). You can change this choice at any time using &ldquo;Cookie preferences&rdquo; in the site footer, or by clearing your browser&rsquo;s site data.</p>

        <h2 className={h}>Your rights</h2>
        <p className={p}>You can ask to see, correct or delete the personal information we hold about you, object to its use, or withdraw consent at any time by contacting us at {BUSINESS.email}. Requests about quote-form enquiries will be passed to the wired.co.im enquiry desk, which holds those records. If you are unhappy with how we handle your data you can complain to the Isle of Man Information Commissioner.</p>

        <h2 className={h}>Changes</h2>
        <p className={p}>We may update this policy from time to time. The date above shows when it was last changed.</p>
      </div>
    </main>
  );
}
