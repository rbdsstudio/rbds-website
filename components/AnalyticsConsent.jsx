"use client";
import Script from "next/script";
import { useEffect, useState } from "react";

// Google Analytics loads only after the visitor presses "Accept". Nothing is sent to Google before that.
// The choice is kept in localStorage ("analytics-consent": "granted" | "denied") and can be changed from the footer.
const KEY = "analytics-consent";
export const OPEN_EVENT = "rbds:cookie-choices";

function clearGaCookies() {
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => n === "_ga" || n.startsWith("_ga_") || n === "_gid")
    .forEach((n) => domains.forEach((d) => { document.cookie = `${n}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`; }));
}

export default function AnalyticsConsent({ gaId }) {
  const [choice, setChoice] = useState(null); // null = not loaded yet
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch {}
    setChoice(saved || "unset");
    setOpen(!saved);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  function decide(value) {
    const wasGranted = choice === "granted";
    try { localStorage.setItem(KEY, value); } catch {}
    setChoice(value);
    setOpen(false);
    if (value === "denied" && wasGranted) { clearGaCookies(); location.reload(); }
  }

  return (
    <>
      {choice === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}</Script>
        </>
      )}
      {open && choice !== null && (
        <div className="cookie-bar" role="dialog" aria-modal="false" aria-labelledby="cookie-title">
          <p id="cookie-title"><b>Allow analytics?</b> We would like to use Google Analytics to see which pages are useful. It sets cookies and sends usage data to Google. The site works the same either way. <a href="/privacy#analytics">Privacy Policy</a></p>
          <div className="cookie-actions">
            <button type="button" className="btn btn-ghost" onClick={() => decide("denied")}>Reject</button>
            <button type="button" className="btn btn-ghost" onClick={() => decide("granted")}>Accept</button>
          </div>
        </div>
      )}
    </>
  );
}
