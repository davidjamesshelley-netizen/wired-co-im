import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";

const KEY = "wired-cookie-consent";
type GtagWindow = Window & { gtag?: (...a: unknown[]) => void };

export function CookieBanner({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { if (!localStorage.getItem(KEY)) setShow(true); } catch { setShow(true); }
  }, []);

  const choose = (v: "all" | "essential") => {
    try { localStorage.setItem(KEY, v); } catch { /* storage unavailable */ }
    (window as GtagWindow).gtag?.("consent", "update", { analytics_storage: v === "all" ? "granted" : "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    setShow(false);
  };

  if (!show) return null;
  return (
    <div role="dialog" aria-label="Cookie preferences" className="fixed inset-x-3 bottom-[calc(6rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-2xl rounded-2xl bg-ink-900 p-5 text-slate-200 shadow-[0_30px_80px_-20px_rgba(0,0,0,.8)] ring-1 ring-white/15 lg:bottom-6 lg:left-6 lg:right-auto lg:mx-0">
      <div className="flex gap-4">
        <Cookie className="mt-0.5 hidden h-6 w-6 shrink-0 text-amber-500 sm:block" aria-hidden="true" />
        <div>
          <p className="text-sm leading-relaxed">We use essential storage to run this site and remember this choice. With your permission we may also allow anonymous analytics. We don&rsquo;t run advertising cookies. See our <a href="/privacy" onClick={(e) => { e.preventDefault(); onNavigate("/privacy"); }} className="font-semibold text-white underline decoration-amber-500 underline-offset-4">Privacy Policy</a>.</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <button type="button" onClick={() => choose("all")} className="btn btn-amber !min-h-11 !py-2.5">Accept</button>
            <button type="button" onClick={() => choose("essential")} className="btn btn-ghost !min-h-11 !py-2.5">Essential only</button>
          </div>
        </div>
      </div>
    </div>
  );
}
