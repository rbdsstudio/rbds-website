"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

// Share a project: native share sheet where available, plus WhatsApp, LinkedIn and copy link.
export default function ShareButtons({ url, title }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => { setCanShare(!!navigator.share); }, []);
  const text = encodeURIComponent(`${title} — ${url}`);
  const native = async () => {
    try { await navigator.share({ title, url }); } catch {}
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };
  return (
    <div className="share-row" aria-label="Share this project">
      <span className="muted">Share:</span>
      {canShare && <button type="button" className="btn btn-ghost" onClick={native}><Icon name="external" size={14} /> Share</button>}
      <a className="btn btn-ghost" href={`https://wa.me/?text=${text}`} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={14} /> WhatsApp</a>
      <a className="btn btn-ghost" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={14} /> LinkedIn</a>
      <button type="button" className="btn btn-ghost" onClick={copy} aria-live="polite">{copied ? <><Icon name="check" size={14} /> Copied</> : "Copy link"}</button>
    </div>
  );
}
