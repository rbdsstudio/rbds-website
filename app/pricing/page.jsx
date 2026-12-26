import Link from "next/link";
import Accordion from "../../components/Accordion";
import PriceCalculator from "../../components/PriceCalculator";
import { PageHero, SectionHead, Cta, CheckList, JsonLd } from "../../components/Blocks";
import { site, plans, services, PRICES_CONFIRMED } from "../../data/site";

export const metadata = { title: "Pricing and Packages", description: "How RB Digital Studio prices websites, SEO, automation and website care: clear package scopes, a free call and a written quote before any work starts.", alternates: { canonical: "/pricing" } };

const pfaq = [
  { q: "Why is there no fixed price?", a: "Every business needs a different scope. After a free call you receive a written quote with the exact price, what is included and the delivery date." },
  { q: "How do payments work?", a: "Usually 50% to start and 50% at launch for smaller projects, or milestone payments for larger ones — always agreed in writing." },
  { q: "What's not included?", a: "Third-party costs such as your domain name, hosting, paid plugins or stock photos are listed separately in your quote." },
  { q: "Do you offer discounts for startups or NGOs?", a: "Ask me. I'm happy to discuss a scope that fits your budget." },
];

export default function Pricing() {
  const ld = PRICES_CONFIRMED && { "@context": "https://schema.org", "@type": "OfferCatalog", name: `${site.brand} pricing`, itemListElement: plans.filter((p) => p.price.startsWith("₹")).map((p) => ({ "@type": "Offer", name: p.name, description: p.for, priceCurrency: "INR", price: p.price.replace(/[^\d]/g, "") })) };
  return (
    <>
      {ld && <JsonLd data={ld} />}
      <PageHero crumbs={[{ name: "Pricing", href: "/pricing" }]} eyebrow="Pricing" title="How pricing works" text="Pick the package that fits, tell me about your business, and get a written quote with the exact price before any work starts." />
      <section className="sec">
        <div className="container">
          <div className="plans plans-light" data-stagger>
            {plans.map((p) => (
              <article key={p.name} className={`plan ${p.featured ? "plan-hot" : ""}`} data-reveal>
                <h3>{p.name}</h3>
                <p className="plan-for">{p.for}</p>
                <p className="plan-price">{PRICES_CONFIRMED ? <><b>{p.price}</b> <span>{p.unit}</span></> : <b>Written quote</b>}</p>
                <CheckList items={p.items} />
                <Link href="/contact" className={`btn btn-block ${p.featured ? "btn-primary" : "btn-outline-white"}`}>Get started</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      {PRICES_CONFIRMED && <section className="sec sec-mist" id="calculator">
        <div className="container">
          <SectionHead eyebrow="Price calculator" title="Estimate your website cost" text="Pick what you need and see a rough range instantly." center />
          <PriceCalculator />
        </div>
      </section>}
      {PRICES_CONFIRMED && <section className="sec">
        <div className="container">
          <SectionHead eyebrow="By service" title="Starting prices for each service" center />
          <div className="grid-3" data-stagger>
            {services.filter((s) => s.from).map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="card value" data-reveal style={{ color: "inherit" }}>
                <h3>{s.title}</h3><p style={{ margin: "6px 0 14px" }}>{s.short}</p><p className="svc-from" style={{ margin: 0 }}>From <b>{s.from}</b> · {s.timeline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>}
      <section className="sec">
        <div className="container narrow">
          <SectionHead eyebrow="Pricing FAQ" title="Questions about cost" center />
          <Accordion items={pfaq} />
        </div>
      </section>
      <Cta title="Get your custom quote" />
    </>
  );
}
