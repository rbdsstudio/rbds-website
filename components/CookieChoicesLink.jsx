"use client";
import { OPEN_EVENT } from "./AnalyticsConsent";

export default function CookieChoicesLink() {
  return <button type="button" className="linklike" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>Cookie choices</button>;
}
