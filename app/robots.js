import { site } from "../data/site";

// Netlify sets CONTEXT at build time: "production", "deploy-preview" or "branch-deploy".
// Preview copies tell crawlers to stay away, so only the production site is indexed.
const isPreview = !!process.env.CONTEXT && process.env.CONTEXT !== "production";

export default function robots() {
  if (isPreview) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/thank-you"] }, sitemap: `${site.url}/sitemap.xml`, host: site.url };
}
