import Link from "next/link";
import { PageHero } from "../../components/Blocks";
import { site } from "../../data/site";

export const metadata = {
  title: "Refund, Cancellation and Delivery Policy",
  description: "How cancellations, refunds and delivery work for RB Digital Studio projects and website care plans.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicy() {
  const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <>
      <PageHero crumbs={[{ name: "Refund policy", href: "/refund-policy" }]} eyebrow="Legal" title="Refund, Cancellation and Delivery Policy" text="Last updated: 26 December 2026" />
      <section className="sec">
        <div className="container narrow prose">
          <p className="note">We build custom digital work, so refunds depend on how much work was done. This page explains exactly how. Your written quote can set different terms; if it does, the quote applies.</p>

          <h2>How delivery works</h2>
          <p>Everything we deliver is digital: a live website, files, access to accounts in your name, or reports. Nothing is shipped by post. Work starts after you accept the written quote and pay the advance. The quote gives an estimated delivery date, which depends on receiving your content, feedback and approvals on time. If we expect a delay on our side, we tell you as soon as we know, with a new date.</p>

          <h2>Cancelling a project</h2>
          <ul>
            <li><b>Before any work starts:</b> we refund the full advance.</li>
            <li><b>After work has started but before delivery:</b> we refund the advance minus the value of the work already done. We show you what was done and how the amount was worked out, based on the stages in your quote. You receive the work completed so far once it is paid for.</li>
            <li><b>After you approve the finished work:</b> the project is complete and the payment is not refundable. Problems in what we delivered are still fixed free of charge during the support period in your quote.</li>
          </ul>
          <p>If we cancel a project for reasons on our side, we refund everything you paid for work that has not been delivered.</p>

          <h2>Third-party costs</h2>
          <p>Money paid to other companies for your project, such as domains, hosting, paid plugins or stock images, cannot be refunded by us once it is spent. These are usually bought in your name, so they stay yours.</p>

          <h2>Website care plans</h2>
          <p>Care plans are month to month unless you choose otherwise in writing. You can cancel any time by email; the plan stops at the end of the month already paid for, and there is no charge after that.</p>

          <h2>How to ask for a refund</h2>
          <p>Email {mail} with the subject &quot;Cancellation&quot; or &quot;Refund&quot; and your project name. We reply within 2 working days. Once the amount is agreed, we send it within 14 days to the same UPI ID or bank account you paid from.</p>

          <h2>Complaints</h2>
          <p>If you are unhappy with how a cancellation or refund was handled, email {mail} with the subject &quot;Complaint&quot;. We acknowledge it within 7 days and aim to resolve it within 30 days. This does not affect your rights under consumer law. See also our <Link href="/terms">Terms</Link>.</p>
        </div>
      </section>
    </>
  );
}
