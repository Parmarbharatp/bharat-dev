import type { Metadata } from "next";
import { WorkCard } from "@/components/work-card";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies by full stack developer Bharat Parmar: SeaNeB Jobs, MyAhmedabad, SeaNeB Central and FinWise.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <>
      <section className="page-head dark-top"><div className="wrap"><h1 data-title data-intro>Work</h1><p className="lead" data-after data-intro>Two live products, the service behind one of them, and a personal project. Each case study explains what I built and how it works.</p></div></section>
      <section className="wrap cards end">{projects.map((p, i) => <WorkCard key={p.slug} project={p} heading="h2" priority={i === 0} />)}</section>
    </>
  );
}
