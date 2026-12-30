import type { Link } from "@/content/projects";

export function ProjectLinks({ links }: { links: Link[] }) {
  if (!links.length) return null;
  return (
    <ul className="links">
      {links.map((l) => (
        <li key={l.href}><a href={l.href} target="_blank" rel="noopener">{l.label}<span aria-hidden="true"> ↗</span></a></li>
      ))}
    </ul>
  );
}
