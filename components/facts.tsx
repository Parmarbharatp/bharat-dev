import { logos } from "@/content/logos";
import { facts } from "@/content/profile";

/** The four things a recruiter looks for first. */
export function Facts() {
  return (
    <dl className="wrap facts-row" data-intro>
      {facts.map((f) => (
        <div key={f.label} className={f.logos ? "tile" : "tile short"} data-count={f.logos?.length}>
          <dt>{f.label}</dt>
          {f.logos ? (
            <dd className="tile-logos">
              {f.logos.map((name) => (
                <span key={name}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={logos[name].path} fill={logos[name].color} /></svg>
                  {name}
                </span>
              ))}
            </dd>
          ) : <dd className="tile-main">{f.value}<small>{f.note}</small></dd>}
        </div>
      ))}
    </dl>
  );
}
