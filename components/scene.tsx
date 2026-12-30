import Image from "next/image";
import { getProject } from "@/content/projects";

/** A solid shape: copies of its outline, each a little further back. */
function Depth({ layers }: { layers: number }) {
  return <>{Array.from({ length: layers }, (_, i) => <i key={i} className="edge" style={{ transform: `translateZ(${-(i + 1) * 3}px)` }} />)}</>;
}

function Device({ slug, className }: { slug: string; className: string }) {
  const shot = getProject(slug)!.phone!;
  return (
    <div className={`at ${className}`}><div className="enter"><div className="float device">
      <Depth layers={5} />
      <div className="screen"><Image src={shot.src} alt="" width={624} height={shot.height} sizes="230px" priority data-page="" /></div>
    </div></div></div>
  );
}

/** The portrait in the middle of the two live products. With `solo` it shows the portrait only. */
export function Scene({ solo = false }: { solo?: boolean }) {
  return (
    <div className="scene" data-intro>
      <div className="fit"><div className="scrub"><div className="pointer"><div className="rig">
        <div className="floor" aria-hidden="true"><i /><i /><i /></div>
        <div className="slab"><Depth layers={10} /><span /></div>
        <div className="person"><Image src="/images/bharat-parmar.png" alt="Portrait of Bharat Parmar in a blue jacket" width={753} height={862} priority sizes="(max-width: 960px) 80vw, 560px" /></div>
        {!solo && (
          <>
            <Device slug="myahmedabad" className="back" />
            <Device slug="seaneb-jobs" className="front" />
            <div className="at note-deal" aria-hidden="true"><div className="enter"><p className="float note"><b>Deal at ₹1,300</b>AI bargaining, MyAhmedabad</p></div></div>
            <div className="at note-api" aria-hidden="true"><div className="enter"><p className="float note dark"><b>320+ endpoints</b>460+ tests, SeaNeB Jobs API</p></div></div>
          </>
        )}
      </div></div></div></div>
    </div>
  );
}
