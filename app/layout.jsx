import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import MobileBar from "../components/MobileBar";
import FloatingContact from "../components/FloatingContact";
import Tilt from "../components/Tilt";
import { JsonLd } from "../components/Blocks";
import { site, services, liveStudioSocial } from "../data/site";
import AnalyticsConsent from "../components/AnalyticsConsent";

const title = `${site.brand} | Web Development, SEO & Automation in Bhubaneswar`;
const gaId = process.env.NEXT_PUBLIC_GA_ID;

// Search engine ownership tags. Set these in the hosting dashboard (Environment variables), then redeploy:
// NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION = the content="..." value from Google Search Console (HTML tag method)
// NEXT_PUBLIC_BING_SITE_VERIFICATION   = the content="..." value from Bing Webmaster Tools (meta tag method)
const verification = {
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
  ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}),
};

const isPreview = !!process.env.CONTEXT && process.env.CONTEXT !== "production"; // Netlify deploy previews

export const metadata = {
  ...(Object.keys(verification).length ? { verification } : {}),
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.brand}` },
  description: site.description,
  keywords: ["RB Digital Studio", "RBDS", "website design Bhubaneswar", "web development Odisha", "SEO services Bhubaneswar", "small business website India", "business automation", "Google Sheets dashboard", "website maintenance"],
  authors: [{ name: site.founder }],
  creator: site.founder,
  openGraph: { title, description: site.description, url: site.url, siteName: site.brand, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: isPreview ? { index: false, follow: false } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false },
  alternates: { canonical: "/", types: { "application/rss+xml": [{ url: "/feed.xml", title: `${site.brand} — Insights` }] } },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } } : {}),
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#0B1120" }] };

const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.brand,
      alternateName: [site.short, site.legacyBrand],
      slogan: site.tagline,
      description: site.description,
      url: site.url,
      logo: `${site.url}/brand/rbds-icon-512.png`,
      email: site.email,
      ...(site.phone ? { telephone: site.phone } : {}),
      founder: { "@id": `${site.url}/#founder` },
      address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: "IN" },
      areaServed: [{ "@type": "City", name: "Bhubaneswar" }, { "@type": "State", name: "Odisha" }, { "@type": "Country", name: "India" }],
      knowsLanguage: ["en", "hi", "or"],
      ...(liveStudioSocial.length ? { sameAs: liveStudioSocial.map((s) => s.url) } : {}),
      hasOfferCatalog: {
        "@type": "OfferCatalog", name: "Digital services",
        itemListElement: services.filter((s) => s.status !== "coming").map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}` } })),
      },
    },
    { "@type": "Person", "@id": `${site.url}/#founder`, name: site.founder, jobTitle: "Founder", worksFor: { "@id": `${site.url}/#organization` }, url: `${site.url}/about`, sameAs: Object.values(site.social) },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.brand, alternateName: site.short, publisher: { "@id": `${site.url}/#organization` }, inLanguage: "en-IN" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* Netlify's edge inserts a promotional HTML comment and a line break into <head> on every response, which
            React cannot hydrate (error #418). Remove comment and blank text nodes from <head> before React starts. */}
        <script dangerouslySetInnerHTML={{ __html: `try{for(var n=document.head.firstChild,x;n;n=x){x=n.nextSibling;if(n.nodeType===8||(n.nodeType===3&&!n.nodeValue.trim()))n.parentNode.removeChild(n)}}catch(e){}try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}` }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <JsonLd data={orgLd} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
        <MobileBar />
        <FloatingContact />
        <Tilt />
        {gaId && <AnalyticsConsent gaId={gaId} />}
      </body>
    </html>
  );
}
