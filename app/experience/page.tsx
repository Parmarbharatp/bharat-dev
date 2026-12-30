import type { Metadata } from "next";
import { jobs, profile, skills } from "@/content/profile";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work history, skills and education of Bharat Parmar.",
  alternates: { canonical: "/experience" },
};

export default function Experience() {
  return (
    <>
      <section className="page-head dark-top"><div className="wrap head-row"><div><h1 data-title data-intro>Experience</h1><p className="lead" data-after data-intro>One year at Seaneb Technologies, first as an intern and now full time, after two earlier internships.</p></div><a className="button" href={profile.resume} target="_blank" rel="noopener">Open resume</a></div></section>
      <section className="band">
        <div className="wrap">
          <ol className="timeline" data-rows>
            {jobs.map((j) => (
              <li key={j.role + j.from}>
                <p className="when">{j.from}<br />to {j.to}</p>
                <div><h2>{j.role}</h2><p className="where">{j.company}, {j.place}</p><ul className="points">{j.points.map((x) => <li key={x}>{x}</li>)}</ul></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split">
          <h2 className="title" data-split>Skills, and where I used them</h2>
          <dl className="skills" data-rows>{skills.map((s) => <div key={s.area}><dt>{s.area}</dt><dd className="tools">{s.tools.join(", ")}</dd><dd className="proof">{s.proof}</dd></div>)}</dl>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <h2 className="title" data-split>Education</h2>
          <div className="school"><h3>B.Tech in Information Technology</h3><p>Birla Vishwakarma Mahavidyalaya (BVM), Vallabh Vidyanagar, Anand</p><p>Jul 2022 to May 2026</p></div>
        </div>
      </section>
    </>
  );
}
