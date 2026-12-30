import type { Metadata } from "next";
import Link from "next/link";
import { Facts } from "@/components/facts";
import { Layers } from "@/components/layers";
import { Scene } from "@/components/scene";
import { WorkCard } from "@/components/work-card";
import { jobs, profile, skills } from "@/content/profile";
import { projects } from "@/content/projects";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="hero dark-top">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1 data-title data-intro>Bharat Parmar builds web products end to end.</h1>
            <p className="hero-role" data-after data-intro>Full stack developer, Ahmedabad</p>
            <p className="lead" data-after data-intro>Two products I work on are live today on web, Android and iOS.</p>
            <div className="actions" data-after data-intro>
              <Link className="button" href="/work">See my work</Link>
              <a className="button ghost" href={`mailto:${profile.email}`}>Email me</a>
            </div>
          </div>
          <Scene />
        </div>
        <Facts />
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="title" data-split>Selected work</h2>
          <div className="cards">{projects.map((p) => <WorkCard key={p.slug} project={p} />)}</div>
        </div>
      </section>

      <section className="band layers-band">
        <div className="wrap">
          <div className="intro">
            <h2 className="title" data-split>One offer, four layers</h2>
            <p className="lead">This is what I mean by full stack. On MyAhmedabad a customer can bargain with an AI shopkeeper. Follow one offer through everything I built to make that work.</p>
          </div>
          <Layers />
          <Link className="text-link" href="/work/myahmedabad">Try the bargaining yourself <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2 className="title" data-split>Experience</h2>
          <ol className="deck">
            {jobs.map((j, i) => (
              <li key={j.role + j.from} style={{ "--i": i } as React.CSSProperties}>
                <article>
                  <div><h3>{j.role}</h3><p>{j.company}, {j.place}</p></div>
                  <ul className="points">{j.points.slice(0, 2).map((x) => <li key={x}>{x}</li>)}</ul>
                  <time>{j.from} to {j.to}</time>
                </article>
              </li>
            ))}
          </ol>
          <Link className="text-link" href="/experience">See full experience <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="title" data-split>Tools I use</h2>
          <dl className="toolbox" data-keys>{skills.map((s) => <div key={s.area}><dt>{s.area}</dt>{s.tools.map((t) => <dd key={t}>{t}</dd>)}</div>)}</dl>
        </div>
      </section>
    </>
  );
}
