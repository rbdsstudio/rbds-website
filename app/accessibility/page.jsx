import { PageHero } from "../../components/Blocks";
import { site } from "../../data/site";

export const metadata = { title: "Accessibility Statement", alternates: { canonical: "/accessibility" } };

export default function Accessibility() {
  return (
    <>
      <PageHero crumbs={[{ name: "Accessibility", href: "/accessibility" }]} eyebrow="Accessibility" title="Accessibility Statement" text="Last updated: 26 December 2026" />
      <section className="sec">
        <div className="container narrow prose">
          <p>We want this website to be usable by everyone, including people who use a keyboard, a screen reader or zoom. We aim to meet WCAG 2.2 Level AA.</p>
          <h2>What we have done</h2>
          <ul>
            <li>Text and controls with strong colour contrast, in light and dark themes</li>
            <li>Full keyboard navigation with visible focus outlines and a skip link</li>
            <li>Labelled form fields with clear error messages</li>
            <li>Meaningful headings and text descriptions for informative images</li>
            <li>Reduced motion for visitors who ask for it in their device settings</li>
            <li>Pages that fit screens from 320 pixels wide without sideways scrolling</li>
          </ul>
          <h2>How we checked</h2>
          <p>In December 2026 we tested the main pages with automated tools (axe and Lighthouse) and found no errors, and checked that keyboard focus is visible on the home, contact and policy pages in Chrome, Firefox and Safari&apos;s engine. Automated tools catch only some problems, and this site has not had a formal audit by an accessibility specialist or testing with disabled users, so some issues may remain.</p>
          <h2>Known limits</h2>
          <ul>
            <li>The interactive demo tools are newer and have had less testing than the main pages.</li>
            <li>Project screenshots show interfaces as images; their text descriptions summarise them rather than repeating every word.</li>
          </ul>
          <h2>Tell us about a problem</h2>
          <p>If anything is hard to use, email <a href={`mailto:${site.email}`}>{site.email}</a> with the page and what happened. We reply within 2 working days and can send the information in another format.</p>
        </div>
      </section>
    </>
  );
}
