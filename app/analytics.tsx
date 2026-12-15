"use client";

import Script from "next/script";
import { useCallback, useEffect, useState } from "react";

// Measurement IDs are public. NEXT_PUBLIC_GA_ID can override this value in Vercel.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-7Z5QP3LLVG";
// Container IDs are public. NEXT_PUBLIC_GTM_ID can override this value in Vercel.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-NBFZC76D";
const STORAGE_KEY = "na-analytics-consent";
const OPEN_EVENT = "na-cookie-settings";

type Choice = "granted" | "denied" | null;
type Gtag = (...args: unknown[]) => void;

function readChoice(): Choice {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function writeChoice(value: Exclude<Choice, null>) {
  try { window.localStorage.setItem(STORAGE_KEY, value); } catch { /* storage can be unavailable */ }
}

function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const bare = host.replace(/^www\./, "");
  document.cookie.split(";").map((c) => c.trim().split("=")[0]).filter((n) => n === "_ga" || n.startsWith("_ga_")).forEach((name) => {
    for (const domain of [host, `.${host}`, `.${bare}`]) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}`;
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  });
}

/** Sends a GA4 event. Does nothing unless the visitor accepted analytics. Never pass personal data. */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", name, params);
}

export function CookieSettingsLink() {
  if (!GA_ID) return null;
  return <button type="button" className="cookie-settings-link" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>Cookie settings</button>;
}

export default function Analytics() {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = readChoice();
    setChoice(stored);
    setOpen(stored === null);
    setReady(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  // Count contact clicks without touching every link in the markup.
  useEffect(() => {
    if (choice !== "granted") return;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest?.("a");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("mailto:")) trackEvent("contact_click", { method: "email" });
      else if (href.startsWith("tel:")) trackEvent("contact_click", { method: "phone" });
      else if (href.includes("wa.me") || href.includes("whatsapp")) trackEvent("contact_click", { method: "whatsapp" });
      else if (href.includes("#discussion")) trackEvent("cta_click", { destination: "discussion_form" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [choice]);

  const decide = useCallback((value: Exclude<Choice, null>) => {
    writeChoice(value);
    setChoice(value);
    setOpen(false);
    if (value === "denied") clearAnalyticsCookies();
  }, []);

  if (!GA_ID || !ready) return null;

  return <>
    {choice === "granted" && <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}</Script>
      {GTM_ID && <Script id="gtm-init" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}</Script>}
    </>}
    {open && <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Analytics cookies">
      <p>We would like to use Google Analytics and Google Tag Manager to see which pages lead to enquiries. They run only if you accept. No advertising cookies are used. <a href="/privacy">Privacy notice</a></p>
      <div className="cookie-banner-actions">
        <button type="button" className="cookie-btn" onClick={() => decide("denied")}>Decline</button>
        <button type="button" className="cookie-btn" onClick={() => decide("granted")}>Accept</button>
      </div>
    </div>}
  </>;
}
