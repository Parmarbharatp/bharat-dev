"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/content/profile";

export function ContactForm() {
  const [copied, setCopied] = useState("");
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `${data.get("topic")} - ${data.get("name")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(String(data.get("message")))}`;
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("Email address copied");
    } catch {
      setCopied("Copying is blocked here. Please select the address above.");
    }
  };
  return (
    <>
      <div className="mail-row">
        <a className="big-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        <button type="button" className="button ghost" onClick={copy}>Copy address</button>
        <span role="status">{copied}</span>
      </div>
      <form className="form" onSubmit={send}>
        <label htmlFor="name">Your name<input id="name" name="name" autoComplete="name" required maxLength={80} /></label>
        <label htmlFor="topic">What is it about?
          <select id="topic" name="topic" defaultValue="A job role"><option>A job role</option><option>A project</option><option>A question about my work</option></select>
        </label>
        <label htmlFor="message" className="wide">Message<textarea id="message" name="message" rows={6} required maxLength={1500} /></label>
        <div className="wide form-end"><button className="button" type="submit">Write the email</button><span>Opens in your own email app. Nothing is stored on this site.</span></div>
      </form>
    </>
  );
}
