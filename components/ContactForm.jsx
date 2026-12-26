"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { services, site, budgets as budgetOptions } from "../data/site";
import Icon from "./Icon";

const empty = { name: "", email: "", phone: "", org: "", service: "", budget: "", timeline: "", country: "India", contactVia: "Email", website: "", details: "", consent: false, company: "" };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please enter a valid email, like name@business.com.";
  if (!v.service) e.service = "Please choose the service you need.";
  if (v.details.trim().length < 20) e.details = "Please describe your project in at least 20 characters.";
  if (v.website.trim() && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i.test(v.website.trim())) e.website = "Please enter a valid website address, like example.com.";
  if (!v.consent) e.consent = "Please confirm you have read the Privacy Policy.";
  return e;
}

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");
  const [serverMsg, setServerMsg] = useState("");
  const startedAt = useRef(Date.now());
  const source = useRef("");
  const form = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const match = services.find((s) => s.slug === q.get("service"));
    const budget = q.get("budget");
    const industry = q.get("industry");
    const note = q.get("note");
    // Lead source: UTM tags from this visit, else the first site that sent the visitor here.
    try {
      const utm = ["utm_source", "utm_medium", "utm_campaign"].map((k) => q.get(k)).filter(Boolean).join(" / ");
      if (utm) sessionStorage.setItem("lead_source", utm);
      else if (!sessionStorage.getItem("lead_source") && document.referrer && !document.referrer.startsWith(window.location.origin)) sessionStorage.setItem("lead_source", new URL(document.referrer).hostname);
      source.current = sessionStorage.getItem("lead_source") || "Direct / unknown";
    } catch { source.current = "Unknown"; }
    setValues((v) => ({
      ...v,
      service: match ? match.title : v.service,
      budget: budget && budgetOptions.includes(budget) ? budget : v.budget,
      details: note && !v.details ? `Estimate: ${note}\n\n` : industry && !v.details ? `Business type: ${industry}\n` : v.details,
    }));
  }, []);

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((v) => ({ ...v, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  };

  async function submit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { form.current.elements[first].focus(); return; }
    setState("sending");
    const extra = [values.phone && `Phone/WhatsApp: ${values.phone}`, values.org && `Company: ${values.org}`, values.budget && `Budget: ${values.budget}`, values.timeline && `Timeline: ${values.timeline}`, values.country && `Country: ${values.country}`, values.contactVia && `Preferred contact: ${values.contactVia}`, values.website && `Current website: ${values.website}`].filter(Boolean).join("\n");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name, email: values.email, service: values.service,
          details: extra ? `${extra}\n\n${values.details}` : values.details,
          company: values.company, startedAt: startedAt.current, source: source.current,
        }),
      });
      if (res.status >= 400 && res.status < 500) {
        // The server rejected the input (validation, too fast, rate limit): show its message, don't bypass it.
        const data = await res.json().catch(() => ({}));
        setServerMsg(data.error || "Please check the form and try again.");
        setState("rejected");
        return;
      }
      if (!res.ok) {
        // Delivery failed on our side (5xx). Backup channel: Netlify Forms (stored in the Netlify dashboard, emailed by its notification setting).
        const backup = await fetch("/__forms.html", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ "form-name": "enquiry", name: values.name, email: values.email, service: values.service, details: (extra ? `${extra}\n\n${values.details}` : values.details) + (source.current ? `\n\nLead source: ${source.current}` : ""), company: values.company || "" }).toString(),
        });
        if (!backup.ok) throw new Error("failed");
      }
      router.push("/thank-you");
    } catch {
      setState("failed");
    }
  }

  const field = (name) => ({
    id: name, name, value: values[name], onChange: change,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const err = (name) => errors[name] && <p className="field-error" id={`${name}-error`}>{errors[name]}</p>;

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate>
      <div className="form-row">
        <div className="field"><label htmlFor="name">Full name <span aria-hidden="true">*</span></label><input {...field("name")} autoComplete="name" required />{err("name")}</div>
        <div className="field"><label htmlFor="email">Business email <span aria-hidden="true">*</span></label><input {...field("email")} type="email" autoComplete="email" required />{err("email")}</div>
      </div>
      <div className="form-row">
        <div className="field"><label htmlFor="phone">Phone / WhatsApp <span className="opt">(optional)</span></label><input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" /></div>
        <div className="field">
          <label htmlFor="service">Service required <span aria-hidden="true">*</span></label>
          <select {...field("service")} required>
            <option value="">Choose a service</option>
            {services.filter((s) => s.status !== "coming").map((s) => <option key={s.slug}>{s.title}</option>)}
            <option>Not sure yet</option>
          </select>
          {err("service")}
        </div>
      </div>
      <div className="form-row">
      <div className="field"><label htmlFor="org">Company name <span className="opt">(optional)</span></label><input {...field("org")} autoComplete="organization" /></div>
      <div className="field">
        <label htmlFor="budget">Estimated budget <span className="opt">(optional)</span></label>
        <select {...field("budget")}>
          <option value="">Prefer not to say</option>
          {budgetOptions.map((b) => <option key={b}>{b}</option>)}
        </select>
      </div>
      </div>
      <div className="form-row">
      <div className="field">
        <label htmlFor="timeline">Timeline <span className="opt">(optional)</span></label>
        <select {...field("timeline")}>
          <option value="">Flexible</option>
          {["As soon as possible", "Within 2 weeks", "Within a month", "1–3 months", "Just exploring"].map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="field"><label htmlFor="website">Current website <span className="opt">(optional)</span></label><input {...field("website")} type="url" inputMode="url" autoComplete="url" placeholder="example.com" />{err("website")}</div>
      </div>
      <div className="form-row">
      <div className="field"><label htmlFor="country">Country</label><input {...field("country")} autoComplete="country-name" /></div>
      <div className="field">
        <label htmlFor="contactVia">Preferred contact method</label>
        <select {...field("contactVia")}>
          {["Email", "Phone call", "WhatsApp", "Video call"].map((c) => <option key={c}>{c}</option>)}
        </select>
        {(values.contactVia === "Phone call" || values.contactVia === "WhatsApp") && !values.phone.trim() && <p className="field-hint">Add your phone number above so I can reach you.</p>}
      </div>
      </div>
      <div className="field"><label htmlFor="details">Project description <span aria-hidden="true">*</span></label><textarea {...field("details")} rows={5} placeholder="What does your business do, and what would you like to improve?" required />{err("details")}</div>
      <div className="field field-check">
        <label className="check"><input type="checkbox" id="consent" name="consent" checked={values.consent} onChange={change} aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? "consent-error" : undefined} /> <span>I agree that RB Digital Studio may use these details to reply to my enquiry, as described in the <a href="/privacy">Privacy Policy</a>. <span aria-hidden="true">*</span></span></label>
        {err("consent")}
      </div>
      <div className="hp" aria-hidden="true"><label htmlFor="company">Leave empty</label><input id="company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={change} /></div>
      <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : <>Send enquiry <Icon name="arrow" size={18} /></>}</button>
      <div role="status" aria-live="polite" className="form-status">
        {state === "rejected" && <p className="form-fallback">{serverMsg}</p>}
        {state === "failed" && (
          <p className="form-fallback">Sorry, the form couldn't send right now — your details are safe. <a href={`mailto:${site.email}?subject=${encodeURIComponent("Project enquiry: " + (values.service || "Website"))}&body=${encodeURIComponent(`Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone}\nCompany: ${values.org}\nBudget: ${values.budget}\nTimeline: ${values.timeline}\nCountry: ${values.country}\nPreferred contact: ${values.contactVia}\nWebsite: ${values.website}\n\n${values.details}`)}`}>Click here to send it by email instead</a>.</p>
        )}
      </div>
      <p className="form-note">Your details are used only to reply to your enquiry. See the <a href="/privacy">Privacy Policy</a>.</p>
    </form>
  );
}
