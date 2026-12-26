import Link from "next/link";
import { PageHero } from "../../components/Blocks";
import { site } from "../../data/site";

export const metadata = {
  title: "Terms and Conditions",
  description: "Terms for using the RB Digital Studio website and for projects: written quotes, payments, ownership, client responsibilities, liability and governing law.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <>
      <PageHero crumbs={[{ name: "Terms", href: "/terms" }]} eyebrow="Legal" title="Terms and Conditions" text="Last updated: 26 December 2026" />
      <section className="sec">
        <div className="container narrow prose">
          <p className="note">These terms cover this website and how projects work. Each project also has its own written quote. If the quote and these terms differ, the quote applies.</p>

          <h2>Who we are</h2>
          <p>{site.brand} ({site.short}) is a founder-led business run by {site.founder} in {site.location}. It is not an incorporated company. Contact: {mail}.</p>

          <h2>Using this website</h2>
          <p>The information here describes our services in general. We keep it accurate and up to date, but it is not an offer: prices, scope and dates are fixed only in a written quote. Please do not misuse the website, for example by sending spam through the form, trying to break its security or copying its content for your own business.</p>
          <p>The free demo tools on this website are examples. They run in your browser, may contain mistakes and are not professional advice.</p>

          <h2>Quotes and agreement</h2>
          <p>Every project starts with a free call and a written quote that sets out the scope, price, payment schedule, number of revision rounds, estimated delivery date and any support period. A project starts when you accept the quote in writing (email or WhatsApp is fine) and pay the advance shown in it.</p>
          <p>Delivery dates are estimates that depend on receiving your content, feedback and approvals on time. If something outside the agreed scope is needed, we will tell you the extra cost and time first and do it only if you agree.</p>

          <h2>Prices, taxes and payments</h2>
          <p>Prices are in Indian rupees unless the quote says otherwise. If GST or any other tax applies, the quote will show it separately. Third-party costs such as your domain, hosting, paid plugins, stock photos or advertising are listed separately and paid by you, usually directly to the provider.</p>
          <p>Unless your quote says otherwise, we ask for 50% before work starts and 50% when you approve the finished work, before handover. Payment is by UPI or bank transfer. Cancellations and refunds are covered in our <Link href="/refund-policy">Refund, Cancellation and Delivery Policy</Link>.</p>

          <h2>Your responsibilities</h2>
          <ul>
            <li>Give accurate information about your business, products, prices and offers.</li>
            <li>Only send us text, photos, logos and other material that you own or have permission to use.</li>
            <li>Check and approve content before it goes live. You are responsible for the claims your website makes about your own business and for your own legal pages, registrations and tax obligations.</li>
            <li>Keep your account passwords private. We work through invited access, not your passwords.</li>
          </ul>

          <h2>Ownership</h2>
          <p>Once you have paid in full, you own the final website content and design made for your project, and your domain, hosting and accounts stay in your name. Fonts, plugins, libraries, themes and other third-party items remain under their own licences. Until full payment, we keep the right to the work. We show your project in our portfolio only with your permission.</p>

          <h2>Our responsibility</h2>
          <p>We will do the work with reasonable care and skill and fix problems in what we delivered during the support period in your quote. We cannot guarantee search rankings, sales or results that depend on others, such as Google, payment providers or your customers. We are not responsible for outages or changes at third-party services such as hosting, email, domain registrars or social media platforms.</p>
          <p>As far as the law allows, our total liability for a project is limited to the amount you paid for that project, and we are not liable for indirect losses such as lost profit. Nothing in these terms limits any liability or right that cannot be limited by law, including your rights as a consumer.</p>

          <h2>Ending a project</h2>
          <p>Either side may end a project by writing to the other if the other side seriously breaks the agreement and does not fix it within 14 days of being told. What happens to payments is set out in the Refund, Cancellation and Delivery Policy.</p>

          <h2>Law and disputes</h2>
          <p>These terms are governed by the laws of India. If there is a problem, please email us first and we will try to sort it out within 30 days. If we cannot agree, the courts at Bhubaneswar, Odisha will have jurisdiction. This does not affect your right to approach a consumer commission or any other forum the law gives you.</p>

          <h2>Changes</h2>
          <p>We may update these terms. The version on this page applies to new quotes; an accepted quote keeps the terms that applied when it was accepted.</p>

          <h2>Contact</h2>
          <p>Questions about these terms: {mail}. See also our <Link href="/privacy">Privacy Policy</Link>.</p>
        </div>
      </section>
    </>
  );
}
