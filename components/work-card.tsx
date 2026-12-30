import Link from "next/link";
import type { Project } from "@/content/projects";
import { ProjectLinks } from "./project-links";
import { Stage } from "./stage";

export function WorkCard({ project: p, heading: H = "h3", priority }: { project: Project; heading?: "h2" | "h3"; priority?: boolean }) {
  return (
    <article className="card" data-wide={Boolean(p.desktop)}>
      <Stage project={p} priority={priority} />
      <div className="card-text">
        <div>
          <H><Link href={`/work/${p.slug}`} className="cover">{p.name}</Link></H>
          <p className="status">{p.status}</p>
        </div>
        <div>
          <p className="lead">{p.line}</p>
          <p className="read" aria-hidden="true">Read the case study <span>→</span></p>
          {p.desktop && <ProjectLinks links={p.links} />}
        </div>
      </div>
    </article>
  );
}
