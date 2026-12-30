import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email Bharat Parmar about full stack, backend or frontend work.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <section className="page-head dark-top"><div className="wrap"><h1 data-title data-intro>Contact</h1><p className="lead" data-after data-intro>Write to me about full stack, backend or frontend work in Ahmedabad or remote.</p></div></section>
      <section className="band">
        <div className="wrap contact-grid">
          <div><ContactForm /></div>
          <aside>
            <h2>Elsewhere</h2>
            <ul className="plain">
              <li><a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
              <li><a href={profile.github} target="_blank" rel="noopener">GitHub</a></li>
              <li><a href={profile.resume} target="_blank" rel="noopener">Resume (PDF)</a></li>
            </ul>
            <h2>Based in</h2>
            <p>{profile.city}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
