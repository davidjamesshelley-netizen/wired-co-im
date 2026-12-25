import { useCallback, useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Why } from "./components/Why";
import { Reviews } from "./components/Reviews";
import { Areas } from "./components/Areas";
import { FAQ } from "./components/FAQ";
import { QuoteForm } from "./components/QuoteForm";
import { Footer } from "./components/Footer";
import { MobileBar } from "./components/MobileBar";
import { CookieBanner } from "./components/CookieBanner";
import { Privacy } from "./components/Privacy";
import { HeatedPiv } from "./components/HeatedPiv";
import { useReveal } from "./components/useReveal";

const norm = (p: string) => p.replace(/\/+$/, "") || "/";
const isPrivacy = (p: string) => norm(p) === "/privacy";
const isHeatedPiv = (p: string) => norm(p) === "/heated-piv";

const HEAD = {
  home: { title: "Electrical Services on the Isle of Man | Wired Electrical", url: "https://wired.co.im/", og: "Wired Electrical Services — Electrician on the Isle of Man" },
  privacy: { title: "Privacy Policy | Wired Electrical Services", url: "https://wired.co.im/privacy", og: "Privacy Policy | Wired Electrical Services" },
  heatedPiv: { title: "Heated PIV Supply & Installation | Wired Electrical Services", url: "https://wired.co.im/heated-piv", og: "Heated PIV — Isle of Man homes | Wired Electrical Services" },
};

function setHead(h: (typeof HEAD)["home"]) {
  document.title = h.title;
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", h.url);
  document.querySelector('meta[property="og:url"]')?.setAttribute("content", h.url);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", h.og);
}

function scrollToHash(hash: string) {
  if (!hash || hash === "#") { window.scrollTo({ top: 0 }); return; }
  const el = document.getElementById(hash.slice(1));
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [service, setService] = useState("");
  const privacy = isPrivacy(path);
  const heatedPiv = isHeatedPiv(path);
  const subpage = privacy || heatedPiv;
  useReveal(subpage);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    setHead(privacy ? HEAD.privacy : heatedPiv ? HEAD.heatedPiv : HEAD.home);
    if (window.location.hash) setTimeout(() => scrollToHash(window.location.hash), 60);
  }, [privacy, heatedPiv, subpage]);

  const navigate = useCallback((href: string) => {
    const [rawPath, hash = ""] = href.split("#");
    const target = rawPath || "/";
    const fullHash = hash ? `#${hash}` : "";
    if (target !== window.location.pathname) {
      window.history.pushState({}, "", target + fullHash);
      setPath(target);
      if (!fullHash) window.scrollTo({ top: 0 });
    } else {
      window.history.pushState({}, "", target + fullHash);
      scrollToHash(fullHash);
    }
  }, []);

  const enquire = useCallback((title: string) => {
    setService(title);
    window.history.replaceState({}, "", "/#quote");
    scrollToHash("#quote");
    window.setTimeout(() => document.getElementById("quote-heading")?.focus({ preventScroll: true }), 0);
  }, []);

  return (
    <>
      <Header onNavigate={navigate} solid={subpage} quoteCtaHref={heatedPiv ? "/heated-piv#piv-enquiry" : "/#quote"} />
      {privacy ? (
        <Privacy onNavigate={navigate} />
      ) : heatedPiv ? (
        <HeatedPiv onNavigate={navigate} />
      ) : (
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <Services onEnquire={enquire} onNavigate={navigate} />
          <Why />
          <Reviews />
          <Areas />
          <FAQ />
          <QuoteForm service={service} onServiceChange={setService} onNavigate={navigate} />
        </main>
      )}
      <Footer onNavigate={navigate} />
      <MobileBar
        onQuote={() => {
          if (privacy) navigate("/#quote");
          else if (heatedPiv) navigate("/heated-piv#piv-enquiry");
          else scrollToHash("#quote");
        }}
      />
      <CookieBanner onNavigate={navigate} />
    </>
  );
}
