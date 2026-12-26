import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { services } from "../../../data/site";

export const runtime = "nodejs";

const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const MAX_BODY_BYTES = 20_000;
const clean = (v, max) => String(v ?? "").trim().slice(0, max);
// Single-line fields go into email headers (subject, reply-to): strip CR/LF and control characters.
const line = (v, max) => clean(v, max).replace(/[\r\n\t\u0000-\u001f\u007f]+/g, " ");
// Only real service names (as offered in the form) are accepted.
const SERVICE_NAMES = new Set([...services.filter((s) => s.status !== "coming").map((s) => s.title), "Not sure yet"]);

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

async function save(message) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return false;
  const { error } = await createClient(url, key).from("contact_messages").insert(message);
  if (error) console.error("[contact] Supabase insert failed:", error.message);
  return !error;
}

async function notify(m) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "contact.rbdsstudio@gmail.com";
  if (!key || !to) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Website <onboarding@resend.dev>",
      to, reply_to: m.email,
      subject: `New enquiry: ${m.service}`,
      text: `Name: ${m.name}\nEmail: ${m.email}\nService: ${m.service}\n\n${m.details}`,
    }),
  });
  if (!res.ok) console.error("[contact] Email failed:", res.status);
  return res.ok;
}

export async function POST(request) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_BODY_BYTES) return NextResponse.json({ error: "Message is too long." }, { status: 413 });

  let body;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return NextResponse.json({ error: "Message is too long." }, { status: 413 });
    body = JSON.parse(raw);
  } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  // Only bots fill the hidden "company" field: drop silently so they don't retry.
  if (body.company) return NextResponse.json({ ok: true });
  // A very fast submit can be a person using autofill, so never fake success here: ask them to resend.
  if (Date.now() - Number(body.startedAt || 0) < 2500) return NextResponse.json({ error: "That was quick. Please wait a moment and press Send again." }, { status: 400 });

  // Netlify sets x-nf-client-connection-ip itself; x-forwarded-for can be supplied by the client.
  const ip = (request.headers.get("x-nf-client-connection-ip") || request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (limited(ip)) return NextResponse.json({ error: "Too many messages. Try again in 10 minutes." }, { status: 429 });

  const src = clean(body.source, 200);
  const message = { name: line(body.name, 100), email: line(body.email, 200), service: line(body.service, 100), details: clean(body.details, 5000) + (src ? `\n\nLead source: ${src}` : "") };
  if (!message.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email) || !SERVICE_NAMES.has(message.service) || message.details.length < 10) {
    return NextResponse.json({ error: "Check the form and try again." }, { status: 400 });
  }

  const [saved, emailed] = await Promise.all([save(message), notify(message).catch(() => false)]);
  if (!saved && !emailed) return NextResponse.json({ error: "Message could not be delivered." }, { status: 503 });
  return NextResponse.json({ ok: true });
}
