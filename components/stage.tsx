import type { Project } from "@/content/projects";
import { Browser, Phone } from "./screens";

/** The large visual of a project: real screens when it has them, a drawing of what it does when it does not. */
export function Stage({ project: p, priority }: { project: Project; priority?: boolean }) {
  return (
    <div className={`stage ${p.stage}`}>
      <div className="tilt"><div className="rise">
        {p.desktop && p.phone ? (
          <>
            {p.gallery && <div className="behind"><Browser shot={p.gallery[0]} sizes="(max-width: 960px) 70vw, 800px" /></div>}
            <div className="main lift"><Browser shot={p.desktop} sizes="(max-width: 960px) 90vw, 1000px" priority={priority} /></div>
            <div className="hand lift"><Phone shot={p.phone} /></div>
          </>
        ) : p.slug === "seaneb-central" ? <LoginDrawing /> : <ReceiptDrawing />}
      </div></div>
    </div>
  );
}

function LoginDrawing() {
  return (
    <div className="draw login" aria-hidden="true">
      <div className="slip otp lift"><small>Enter the code we sent</small><p><b>4</b><b>8</b><b>2</b><b>6</b></p></div>
      <svg viewBox="0 0 120 200" preserveAspectRatio="none">{["M0 100H40C70 100 60 30 120 30", "M0 100H120", "M0 100H40C70 100 60 170 120 170"].map((d) => <path key={d} d={d} pathLength={1} />)}</svg>
      <ul>{["Jobs", "News", "Auto"].map((x) => <li key={x} className="slip lift"><i />SeaNeB {x}<small>Signed in</small></li>)}</ul>
    </div>
  );
}

function ReceiptDrawing() {
  return (
    <div className="draw receipt" aria-hidden="true">
      <div className="lift"><div className="paper"><span className="scan" /><b>Grocery store</b><p><span>Rice 5 kg</span><span>₹410</span></p><p><span>Milk 2 L</span><span>₹130</span></p><p><span>Soap</span><span>₹85</span></p><p className="sum"><span>Total</span><span>₹625</span></p></div></div>
      <svg viewBox="0 0 80 40"><path d="M2 20H74M60 6l14 14-14 14" /></svg>
      <dl className="slip lift"><div><dt>Amount</dt><dd>₹625</dd></div><div><dt>Category</dt><dd>Groceries</dd></div><div><dt>Account</dt><dd>Savings</dd></div></dl>
    </div>
  );
}
