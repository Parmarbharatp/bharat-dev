"use client";

import { useState } from "react";

const PLACES = ["SeaNeB Jobs", "SeaNeB main site", "Central service", "Another product"];
const STEPS = [
  { at: [0, 1], title: "Send to the main site", text: "The person presses Sign in on SeaNeB Jobs. The app stores a random value in a cookie and sends them to the main SeaNeB site." },
  { at: [1, 2], title: "Check the phone number", text: "They enter the OTP once. The central service checks it and creates the main session." },
  { at: [2, 0], title: "Return with a one-time token", text: "The browser goes back to SeaNeB Jobs with a token that works a single time, and only for an address on the approved list." },
  { at: [0, 2], title: "Swap it for a session", text: "The app compares the random value, then its server swaps the token for its own session. Scripts on the page cannot read it." },
  { at: [3, 2], title: "Open another product", text: "Any other SeaNeB product makes the same trip. The person is already signed in on the main site, so there is no second OTP." },
  { at: [2, 0, 1, 3], title: "Sign out once", text: "Signing out anywhere tells the central service to end the web sessions in every product." },
];

export function SigninFlow() {
  const [step, setStep] = useState(0);
  const now = STEPS[step];
  return (
    <div className="flow">
      <ol className="places" aria-hidden="true">
        {PLACES.map((p, i) => <li key={p} data-on={now.at.includes(i)}>{p}</li>)}
      </ol>
      <div className="flow-body" aria-live="polite">
        <h3>{now.title}</h3>
        <p>{now.text}</p>
      </div>
      <div className="flow-actions">
        <button type="button" className="button ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
        <button type="button" className="button" onClick={() => setStep((step + 1) % STEPS.length)}>{step === STEPS.length - 1 ? "Start again" : "Next step"}</button>
        <span>Step {step + 1} of {STEPS.length}</span>
      </div>
    </div>
  );
}
