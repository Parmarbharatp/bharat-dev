"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, profile } from "@/content/profile";

export function Header() {
  const path = usePathname();
  // Remember the page the menu was opened on, so it closes by itself after navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [solid, setSolid] = useState(false);
  const open = openOn === path;

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="site-header" data-solid={solid || open}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap header-row">
        <Link href="/" className="brand">{profile.name}</Link>
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpenOn(open ? null : path)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" aria-label="Main" data-open={open}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : path.startsWith(`${n.href}/`) ? "true" : undefined}>
              {n.label}
            </Link>
          ))}
          <a href={profile.resume} target="_blank" rel="noopener">Resume<span aria-hidden="true"> ↗</span></a>
        </nav>
      </div>
      <i className="progress" aria-hidden="true" />
    </header>
  );
}
