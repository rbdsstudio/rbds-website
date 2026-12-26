import Link from "next/link";
import { PageHero } from "../../components/Blocks";
import { site } from "../../data/site";

export const metadata = {
  title: "Privacy Policy",
  description: "What RB Digital Studio collects through this website, why, who processes it, how long it is kept and how to see, correct or delete your information.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "26 December 2026";

export default function Privacy() {
  const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <>
      <PageHero crumbs={[{ name: "Privacy", href: "/privacy" }]} eyebrow="Legal" title="Privacy Policy" text={`Last updated: ${UPDATED}`} />
      <section className="sec">
        <div className="container narrow prose">
          <p className="note">In short: this website collects only what you type into the enquiry form, uses it to reply to you, sets no cookies, and runs no analytics unless you accept them. You can ask to see, correct or delete your information at any time.</p>

          <h2>Who is responsible</h2>
          <p>{site.brand} ({site.short}) is a founder-led business run by {site.founder} in {site.location}. It is not an incorporated company. {site.founder} decides how information sent through this website is used and is responsible for it. Contact: {mail}.</p>

          <h2>What we collect and why</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">Information</th><th scope="col">Why</th></tr></thead>
              <tbody>
                <tr><td>Name, email, service you need and project description (required in the enquiry form)</td><td>To reply to your enquiry and prepare a quote</td></tr>
                <tr><td>Phone or WhatsApp, company name, budget range, timeline, current website, country and preferred contact method (all optional)</td><td>To understand the project and contact you the way you prefer</td></tr>
                <tr><td>How you found the site: the name of the website that linked to us, or a campaign tag in the link</td><td>To learn which channels bring enquiries. It is sent with your enquiry only</td></tr>
                <tr><td>Emails you send us</td><td>To reply and keep a record of what was agreed</td></tr>
                <tr><td>Technical request data such as IP address and browser type</td><td>Handled by our hosting provider to deliver pages and protect the site. Our server also holds your IP address in memory for up to 10 minutes to stop form spam; it is not saved with your enquiry</td></tr>
              </tbody>
            </table>
          </div>
          <p>We do not ask for Aadhaar, PAN, date of birth, home address, bank or card details through this website. Please do not send passwords or other sensitive information in the form. Information about a client project is covered by that project&apos;s written quote.</p>

          <h2>Cookies and browser storage</h2>
          <p>This website does not set cookies. It uses your browser&apos;s own storage for three small things, which stay on your device:</p>
          <ul>
            <li><b>Theme</b> (light or dark), saved until you clear your browser data.</li>
            <li><b>How you found the site</b>, saved only until you close the tab, and sent only if you submit the form.</li>
            <li><b>Your analytics choice</b>, saved only if analytics is switched on (see below).</li>
          </ul>

          <h2 id="analytics">Analytics</h2>
          <p>Analytics is currently switched off. If we switch on Google Analytics in future, it will load only after you choose &quot;Accept&quot; in the banner, and you can change your choice at any time with the &quot;Cookie choices&quot; link in the footer. Google Analytics sets cookies and sends usage data such as pages visited, device type and approximate location to Google.</p>

          <h2>Who processes your information</h2>
          <p>We use these service providers to run the website. They process your information on our behalf, and their servers may be outside India.</p>
          <ul>
            <li><b>Netlify</b>: hosts the website and, if the main form system is unavailable, receives the enquiry as a backup.</li>
            <li><b>Supabase</b>: database where enquiries are stored. Visitors can add a message but cannot read any.</li>
            <li><b>Resend</b>: sends us an email copy of each enquiry.</li>
            <li><b>Google (Gmail)</b>: our business email inbox.</li>
          </ul>
          <p>We do not sell or rent your information, and we do not share it for advertising. We do not send marketing emails unless you ask for them. We do not put your personal details or passwords into AI tools. We would share information with authorities only where the law requires it.</p>

          <h2>How long we keep it</h2>
          <p>If an enquiry does not become a project, we delete it within 12 months of our last contact. If you become a client, we keep project records for as long as the project and its support period last, and invoices and payment records for as long as tax law requires.</p>

          <h2>Your rights</h2>
          <p>Email {mail} to:</p>
          <ul>
            <li>see the information we hold about you,</li>
            <li>correct or update it,</li>
            <li>delete it (unless we must keep a record by law),</li>
            <li>withdraw a choice you made, such as accepting analytics, or</li>
            <li>raise a complaint about how your information was handled.</li>
          </ul>
          <p>We reply within 30 days. To protect you, we may ask you to write from the email address you used in your enquiry.</p>

          <h2 id="grievance">Grievance contact</h2>
          <p>Grievance contact: {site.founder}, Founder, {site.brand}. Email {mail} with the subject &quot;Privacy complaint&quot;. We acknowledge complaints within 7 days and aim to resolve them within 30 days. If you are not satisfied with our answer, you may approach the Data Protection Board of India once its complaint process applies, or any other authority the law allows.</p>

          <h2>Children</h2>
          <p>Our services are for businesses and adults. This website is not meant for children under 18, and we do not knowingly collect their information. If you think a child has sent us their details, email us and we will delete them.</p>

          <h2>Security</h2>
          <p>The website uses HTTPS, security headers, spam and rate limits on the form, and a database that visitors cannot read. Access to enquiries is limited to the founder. No system is completely secure. If a breach affects your information, we will inform you and the authorities as the law requires.</p>

          <h2>Changes to this policy</h2>
          <p>If we change how we handle information, we will update this page and its date. See also our <Link href="/terms">Terms</Link> and <Link href="/refund-policy">Refund, Cancellation and Delivery Policy</Link>.</p>
        </div>
      </section>
    </>
  );
}
