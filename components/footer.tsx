import Link from "next/link";
import { nav, profile } from "@/content/profile";
import { projects } from "@/content/projects";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-title">Hiring, or have a product to build?</p>
        <a className="footer-mail" data-letters href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="footer-grid">
          <p>{profile.name}<br />{profile.role}<br />{profile.city}</p>
          <nav aria-label="Pages">{nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}</nav>
          <nav aria-label="Projects">{projects.map((p) => <Link key={p.slug} href={`/work/${p.slug}`}>{p.name}</Link>)}</nav>
          <nav aria-label="Profiles">
            <a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener">GitHub</a>
            <a href={profile.resume} target="_blank" rel="noopener">Resume</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
