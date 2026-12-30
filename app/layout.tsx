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

const title = `${profile.name} | ${profile.role} in Ahmedabad`;
const description = "Bharat Parmar is a full stack developer in Ahmedabad, India. He builds live web products with React, Next.js, Node.js, TypeScript and PostgreSQL. See his work and resume.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: { type: "website", siteName: profile.name, locale: "en_IN", title, description },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // The code from Google Search Console, set where the site is deployed.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const viewport: Viewport = { themeColor: "#080d1a", colorScheme: "light" };

// Tells search engines that this site is about one person, and which profiles are theirs.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      jobTitle: profile.role,
      description,
      url: siteUrl,
      image: `${siteUrl}/images/bharat-parmar.png`,
      email: `mailto:${profile.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
      worksFor: { "@type": "Organization", name: "Seaneb Technologies" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Birla Vishwakarma Mahavidyalaya" },
      knowsAbout: ["Full stack development", "React.js", "Next.js", "Node.js", "TypeScript", "JavaScript", "PostgreSQL", "MongoDB", "CI/CD"],
      sameAs: [profile.linkedin, profile.github],
    },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: profile.name, inLanguage: "en", publisher: { "@id": `${siteUrl}/#person` } },
  ],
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
