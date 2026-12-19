"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { site } from "../data/site";

// Desktop floating contact button (phones use MobileBar). WhatsApp if a number is set, else the quote form.
export default function FloatingContact() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (path === "/contact" || path === "/thank-you" || path.startsWith("/demos/")) return null;
  const msg = encodeURIComponent(`Hi ${site.founder.split(" ")[0]}, I found ${site.brand} on your website and want to discuss a project.`);
  return site.whatsapp ? (
    <a className={`fab fab-wa ${show ? "show" : ""}`} href={`https://wa.me/${site.whatsapp}?text=${msg}`} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1} aria-hidden={!show}>
      <Icon name="chat" size={18} /> Chat on WhatsApp
    </a>
  ) : (
    <Link className={`fab ${show ? "show" : ""}`} href="/contact" tabIndex={show ? 0 : -1} aria-hidden={!show}>
      <Icon name="chat" size={18} /> Start a project
    </Link>
  );
}
