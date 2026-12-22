import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";

const KEY = "wired-cookie-consent";
export const OPEN_COOKIE_PREFS = "wired:open-cookie-prefs";
type GtagWindow = Window & { gtag?: (...a: unknown[]) => void };

export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_COOKIE_PREFS));
}

export function CookieBanner({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { if (!localStorage.getItem(KEY)) setShow(true); } catch { setShow(true); }
    const reopen = () => setShow(true);
    window.addEventListener(OPEN_COOKIE_PREFS, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_PREFS, reopen);
  }, []);

  const choose = (v: "all" | "essential") => {
    try { localStorage.setItem(KEY, v); } catch { /* storage unavailable */ }
    (window as GtagWindow).gtag?.("consent", "update", { analytics_storage: v === "all" ? "granted" : "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    setShow(false);
  };

  if (!show) return null;
  return (
    <div role="dialog" aria-label="Cookie preferences" className="fixed inset-x-2 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-30 mx-auto max-w-2xl rounded-xl bg-ink-900 p-3 text-slate-200 shadow-[0_20px_60px_-20px_rgba(0,0,0,.8)] ring-1 ring-white/15 sm:inset-x-3 sm:rounded-2xl sm:p-5 lg:bottom-6 lg:left-6 lg:right-auto lg:mx-0">
      <div className="flex gap-4">
        <Cookie className="mt-0.5 hidden h-6 w-6 shrink-0 text-brand-lime sm:block" aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-xs leading-snug sm:text-sm sm:leading-relaxed">
            <span className="sm:hidden">Essential storage only, plus optional anonymous analytics. No ad cookies. </span>
            <span className="hidden sm:inline">We use essential storage to run this site and remember this choice. With your permission we may also allow anonymous analytics. We don&rsquo;t run advertising cookies. </span>
            See our <a href="/privacy" onClick={(e) => { e.preventDefault(); onNavigate("/privacy"); }} className="font-semibold text-white underline decoration-brand-red underline-offset-4">Privacy Policy</a>.
          </p>
          <div className="mt-2.5 flex gap-2 sm:mt-4">
            <button type="button" onClick={() => choose("all")} className="btn btn-primary !min-h-10 flex-1 !px-3 !py-2 text-sm sm:!min-h-11 sm:flex-none sm:!px-5">Accept</button>
            <button type="button" onClick={() => choose("essential")} className="btn btn-ghost !min-h-10 flex-1 !px-3 !py-2 text-sm sm:!min-h-11 sm:flex-none sm:!px-5">Essential only</button>
          </div>
        </div>
      </div>
    </div>
  );
}
