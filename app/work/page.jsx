import Link from "next/link";
import { PageHero, Cta, DemoCard, SectionHead } from "../../components/Blocks";
import WorkGrid from "../../components/WorkGrid";
import { projects, demos } from "../../data/site";

export const metadata = {
  title: "Work, Demos & Founder Projects",
  description: "Websites, web applications and automation projects by RB Digital Studio — every project honestly labelled as personal, team or demo work.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <>
      <PageHero crumbs={[{ name: "Work", href: "/work" }]} eyebrow="Work" title="What RBDS can build for your business" text="Try the service demos first. Below them are the founder's own builds, each honestly labelled as personal or team work." />
      <section className="sec">
        <div className="container">
          <SectionHead eyebrow="Service demos" title="Try a demo of each service" text="Built with sample data so you can see exactly what you would get." action={<Link href="/demos" className="btn btn-ghost">All demos</Link>} />
          <div className="grid-3" data-stagger>{demos.slice(0, 3).map((d) => <div key={d.slug} data-reveal><DemoCard d={d} /></div>)}</div>
        </div>
      </section>
      <section className="sec sec-mist">
        <div className="container">
          <SectionHead eyebrow="Founder's builds" title="Software built by the founder" text="Real projects with recorded demos. Team projects say so, and every claim can be checked on GitHub." />
          <WorkGrid items={projects} />
        </div>
      </section>
      <Cta title="Want something like this for your business?" />
    </>
  );
}
