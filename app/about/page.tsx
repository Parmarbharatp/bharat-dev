import type { Metadata } from "next";
import Link from "next/link";
import { Scene } from "@/components/scene";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: "Bharat Parmar is a full stack developer from Ahmedabad, Gujarat.",
  alternates: { canonical: "/about" },
};

const HABITS = [
  { title: "Start from the user's problem", text: "MyAhmedabad has bargaining because that is how people buy in the market. The feature came before the technology." },
  { title: "Let the server have the last word", text: "Prices, permissions and payments are checked on the server, even when the screen has already checked them." },
  { title: "Write down how it works", text: "APIs I build come with Swagger documentation, and decisions go into the repository so the next person can follow them." },
  { title: "Test what can break", text: "SeaNeB Jobs has automated tests for the API and both web apps, and they run on every push." },
];

export default function About() {
  return (
    <>
      <section className="hero about dark-top">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1 data-title data-intro>I like building the whole thing.</h1>
            <div className="prose" data-after data-intro>
              <p>I am Bharat, a full stack developer from Ahmedabad. I studied Information Technology at BVM in Vallabh Vidyanagar and work at Seaneb Technologies in Anand.</p>
              <p>At work I build a job portal and the login and payments service behind it. Outside that I build MyAhmedabad, a marketplace for the shops of my own city.</p>
            </div>
            <div className="actions" data-after data-intro><Link className="button" href="/work">See my work</Link><a className="button ghost" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a></div>
          </div>
          <Scene solo />
        </div>
      </section>
      <section className="band">
        <div className="wrap split"><h2 className="title" data-split>How I work</h2><div className="built" data-rows>{HABITS.map((h) => <article key={h.title}><h3>{h.title}</h3><p>{h.text}</p></article>)}</div></div>
      </section>
    </>
  );
}
