import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BargainDemo } from "@/components/bargain-demo";
import { ProjectLinks } from "@/components/project-links";
import { Browser } from "@/components/screens";
import { SigninFlow } from "@/components/signin-flow";
import { Stage } from "@/components/stage";
import { getProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.name, description: p.line, alternates: { canonical: `/work/${p.slug}` } } : {};
}

const TRY_ON = [
  { title: "Photo", text: "The customer saves one photo in private storage. For a child's photo, a parent must confirm first." },
  { title: "Request", text: "The server checks the product and the daily limit of ten images, then adds a job to the queue. Asking for the same look again returns the saved image." },
  { title: "Image", text: "A worker sends the photo and the garment to Gemini's image model and keeps the person's face and body as they are." },
  { title: "Result", text: "The image opens through a link that expires. It is deleted after 60 days, and a failed image gives the daily slot back." },
];

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <section className="case-head dark-top">
        <div className="wrap">
          <p className="crumb"><Link href="/work">Work</Link> / {p.kind}</p>
          <h1 data-title data-intro>{p.name}</h1>
          <div className="case-lead" data-after data-intro><p className="lead">{p.line}</p><ProjectLinks links={p.links} /></div>
          <Stage project={p} priority />
          <dl className="facts">
            <div><dt>Role</dt><dd>{p.role}</dd></div>
            <div><dt>Status</dt><dd>{p.status}</dd></div>
            <div><dt>Year</dt><dd>{p.year}</dd></div>
            <div><dt>Built with</dt><dd>{p.stack.join(", ")}</dd></div>
          </dl>
        </div>
      </section>

      <section className="band">
        <div className="wrap"><div className="statement">{p.about.map((t) => <p key={t} data-read>{t}</p>)}</div></div>
      </section>

      <section className="band flush">
        <div className="wrap split">
          <h2 className="title" data-split>What I built</h2>
          <div className="built" data-rows>{p.built.map((b) => <article key={b.title}><h3>{b.title}</h3><p>{b.text}</p></article>)}</div>
        </div>
      </section>

      {p.demo && (
        <section className="band tint">
          <div className="wrap">
            <h2 className="title" data-split>{p.demo === "bargain" ? "Bargain with the shopkeeper" : "How one login opens every product"}</h2>
            {p.demo === "bargain" ? <BargainDemo /> : <SigninFlow />}
          </div>
        </section>
      )}

      {p.slug === "myahmedabad" && (
        <section className="band">
          <div className="wrap">
            <div className="split-title"><h2 className="title" data-split>Next: try clothes on your own photo</h2><p className="badge">In development</p></div>
            <ol className="steps" data-rows>{TRY_ON.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
          </div>
        </section>
      )}

      <section className={p.demo && p.slug !== "myahmedabad" ? "band" : "band flush"}>
        <div className="wrap split">
          <h2 className="title" data-split>How it fits together</h2>
          <ol className="parts" data-rows>{p.parts.map((x) => <li key={x.name}><b>{x.name}</b><span>{x.text}</span></li>)}</ol>
        </div>
      </section>

      {p.gallery && (
        <section className="band flush">
          <div className="wrap gallery" data-one={p.gallery.length === 1}>{p.gallery.map((g) => <Browser key={g.src} shot={g} sizes="(max-width: 960px) 100vw, 600px" />)}</div>
        </section>
      )}

      <Link href={`/work/${next.slug}`} className="next"><span className="wrap"><small>Next project</small><b>{next.name} <i aria-hidden="true">→</i></b></span></Link>
    </>
  );
}
