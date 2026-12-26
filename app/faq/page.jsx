import Accordion from "../../components/Accordion";
import { PageHero, Cta, JsonLd } from "../../components/Blocks";
import { faqs } from "../../data/site";

// Topic groups for the FAQ page (indexes into `faqs`). Every question appears exactly once.
const groups = [
  { title: "Getting started", idx: [0, 6, 15, 7, 4] },
  { title: "Pricing and payments", idx: [1, 9, 13] },
  { title: "Projects and delivery", idx: [2, 10, 3] },
  { title: "Ownership, AI and security", idx: [8, 11, 12] },
  { title: "After launch", idx: [5, 14] },
];

export const metadata = { title: "FAQ — Website, SEO & Automation Questions", description: "Answers to common questions about website cost, timelines, SEO, maintenance and working with RB Digital Studio.", alternates: { canonical: "/faq" } };

export default function Faq() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <JsonLd data={ld} />
      <PageHero crumbs={[{ name: "FAQ", href: "/faq" }]} eyebrow="FAQ" title="Frequently asked questions" text="Everything you need to know before we start. Can't find your answer? Just ask." />
      <section className="sec">
        <div className="container narrow">
          {groups.map((g) => (
            <div key={g.title} className="faq-group" data-reveal>
              <h2 className="faq-group-h">{g.title}</h2>
              <Accordion items={g.idx.map((i) => faqs[i])} />
            </div>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
