import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Motion } from "@/components/motion";
import { profile, siteUrl } from "@/content/profile";
import "./globals.css";

const geist = localFont({ src: "./fonts/geist.woff2", weight: "100 900", variable: "--geist", display: "swap", adjustFontFallback: false });
// The main file has no rupee sign, so it comes from these two small ones.
const rupee = localFont({ src: "./fonts/geist-rupee.woff2", weight: "100 900", variable: "--rupee", display: "swap", preload: false, adjustFontFallback: false });
const rupeeMono = localFont({ src: "./fonts/geist-mono-rupee.woff2", weight: "100 900", variable: "--rupee-mono", display: "swap", preload: false, adjustFontFallback: false });
const geistMono = localFont({ src: "./fonts/geist-mono.woff2", weight: "100 900", variable: "--geist-mono", display: "swap", preload: false, adjustFontFallback: false });

const description = "Full stack developer in Ahmedabad. I build live products with Next.js, React, Node.js, PostgreSQL and MongoDB, including SeaNeB Jobs and MyAhmedabad.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name}, ${profile.role}`, template: `%s | ${profile.name}` },
  description,
  openGraph: { type: "website", siteName: profile.name, locale: "en_IN", title: `${profile.name}, ${profile.role}`, description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#080d1a", colorScheme: "light" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
  sameAs: [profile.linkedin, profile.github],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${rupee.variable} ${rupeeMono.variable}`} suppressHydrationWarning>
      <body>
        {/* Marks that scripts run, so the first screen can wait for its entrance. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
