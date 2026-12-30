"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  { name: "Screen", title: "A customer offers ₹1,300 for a ₹1,499 kurta", text: "The chat works in English, Hindi, Gujarati and Hinglish. The seller's lowest price is never sent to the browser." },
  { name: "API", title: "The server checks who is asking", text: "It confirms the login, checks the request and reserves one of six offers in a single database step, so two quick taps cannot count as one." },
  { name: "Rules and AI", title: "Gemini talks, the code sets the limit", text: "The model writes the reply and suggests a price. The server then checks that price against the seller's limit before anyone sees it." },
  { name: "Database", title: "The deal is saved for 24 hours", text: "MongoDB keeps the agreed price and when it ends. The cart and checkout read it from here, so the customer pays what was agreed." },
];

export function Layers() {
  const [on, setOn] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // The step crossing the middle of the window decides which layer is lifted.
    const watch = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setOn(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-60% 0px -39% 0px" },
    );
    items.current.forEach((el) => el && watch.observe(el));
    return () => watch.disconnect();
  }, []);

  return (
    <div className="layers">
      <div className="layers-view" aria-hidden="true">
        <div className="iso-tilt"><div className="iso" data-on={on}>
          <i className="rail" /><i className="coin">₹</i>
          <div className="plane p3" data-name="Database"><div><b>Bargain session</b><table><tbody><tr><td>status</td><td>DEAL_MADE</td></tr><tr><td>finalPrice</td><td>1300</td></tr><tr><td>attemptsUsed</td><td>4</td></tr><tr><td>lockExpiresAt</td><td>+24 hours</td></tr></tbody></table></div></div>
          <div className="plane p2" data-name="Rules and AI"><div><b>Price check</b><p>AI suggests<em>₹1,300</em></p><p>Seller limit<em>Safe</em></p><p>Reply<em>Deal</em></p></div></div>
          <div className="plane p1" data-name="API"><div><b>POST /bargain/:id/offer</b><p>Signed in<em>Yes</em></p><p>Request valid<em>Yes</em></p><p>Offers used<em>4 of 6</em></p></div></div>
          <div className="plane p0" data-name="Screen"><div><b>Cotton kurta</b><span className="say">I can do ₹1,328.</span><span className="say me">₹1,300</span><span className="say">Deal. It is yours for 24 hours.</span></div></div>
        </div></div>
      </div>
      <ol className="layers-steps">
        {STEPS.map((s, i) => (
          <li key={s.name} data-i={i} data-on={on === i} ref={(el) => { items.current[i] = el; }}>
            <p>{s.name}</p>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
