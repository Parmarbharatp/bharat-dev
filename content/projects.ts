export type Link = { label: string; href: string };
export type Project = {
  slug: string;
  stage: "navy" | "plum" | "mist";
  name: string;
  kind: string;
  status: string;
  year: string;
  role: string;
  line: string;
  points: string[];
  about: string[];
  built: { title: string; text: string }[];
  parts: { name: string; text: string }[];
  stack: string[];
  links: Link[];
  desktop?: { src: string; alt: string; address: string; height: number };
  phone?: { src: string; alt: string; height: number };
  gallery?: { src: string; alt: string; address: string }[];
  demo?: "bargain" | "signin";
};

export const projects: Project[] = [
  {
    slug: "seaneb-jobs",
    stage: "navy",
    name: "SeaNeB Jobs",
    kind: "Job portal",
    status: "Live on web, Android and iOS",
    year: "2026",
    role: "Full Stack Developer at Seaneb Technologies",
    line: "A local job portal where people find work near them and businesses hire from their own area.",
    points: [
      "Live for job seekers and employers, with a public site, an employer app, a jobs API and a shared login service.",
      "AI writes job descriptions, suggests skills, matches resumes and fills a profile from an uploaded PDF or Word file.",
      "Employers post jobs, track applicants, buy credits and give each team member their own level of access.",
    ],
    about: [
      "Most job sites list openings from across the country. SeaNeB Jobs starts from where a person lives, so a shop in Anand can hire someone who lives in Anand.",
      "I work across the whole product. I rebuilt the backend, develop both web apps, and connect them to the login and payment service that every SeaNeB product shares.",
    ],
    built: [
      { title: "A new backend with the old one's behaviour", text: "The jobs API was rebuilt module by module in TypeScript and Express on PostgreSQL. It has 320+ documented endpoints and 460+ automated tests, and it generates the typed client that both web apps use." },
      { title: "AI that saves typing", text: "Employers get a first draft of the job description. Job seekers upload the resume they already have, and the profile fills itself in for them to check before saving." },
      { title: "Work that happens in the background", text: "Emails, push notifications and job expiry run from a queue stored in PostgreSQL, in a separate worker process, so a slow email never slows down a page." },
      { title: "Pages that search engines can read", text: "City, category and company pages are rendered on the server with structured data and automatic sitemaps. Lighthouse checks loading speed against fixed limits." },
    ],
    parts: [
      { name: "Public website", text: "Next.js. Job search, companies, blogs, resume builder and the job seeker's account." },
      { name: "Employer app", text: "Next.js. Posting, applicants, credits, team roles and activity." },
      { name: "Jobs API and worker", text: "TypeScript, Express, Prisma. Business rules, AI features and queued work." },
      { name: "SeaNeB central service", text: "Login, businesses, payments and invoices, shared with other products." },
      { name: "PostgreSQL and file storage", text: "Data, the job queue, resumes and generated PDFs." },
    ],
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Prisma", "OpenAI API", "Cashfree", "AWS S3 SDK", "Vitest"],
    links: [
      { label: "Open the website", href: "https://jobs.seaneb.com" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.seaneb.jobs" },
      { label: "App Store", href: "https://apps.apple.com/us/app/seaneb-jobs/id6771252744" },
    ],
    desktop: { src: "/images/seaneb-jobs-desktop.webp", alt: "SeaNeB Jobs home page", address: "jobs.seaneb.com", height: 2230 },
    phone: { src: "/images/seaneb-jobs-mobile.webp", alt: "SeaNeB Jobs on a phone", height: 2960 },
    gallery: [
      { src: "/images/seaneb-jobs-search.webp", alt: "SeaNeB Jobs search page with a job title and city search box", address: "jobs.seaneb.com/in" },
      { src: "/images/seaneb-jobs-resume-builder.webp", alt: "Free resume builder on SeaNeB Jobs", address: "jobs.seaneb.com/free-resume-builder" },
    ],
  },
  {
    slug: "myahmedabad",
    stage: "plum",
    name: "MyAhmedabad",
    kind: "Local marketplace",
    status: "Live on web, Android and iOS",
    year: "2026",
    role: "Full Stack Developer",
    line: "An online marketplace for Ahmedabad's local shops, where customers can still bargain like they do in the market.",
    points: [
      "Live marketplace with separate customer, seller and admin panels on 130+ REST endpoints.",
      "Customers bargain with an AI shopkeeper in English, Hindi, Gujarati or Hinglish, and the agreed price is locked for 24 hours.",
      "Now building AI virtual try-on, so a customer can see clothes on their own photo before ordering.",
    ],
    about: [
      "Buying from a local shop usually means talking about the price. Online shops removed that. MyAhmedabad keeps it, and gives small shops the tools that large sellers have.",
      "I built the customer site, the seller and admin dashboards, and the API that serves the website and the mobile apps.",
    ],
    built: [
      { title: "Bargaining with rules", text: "Google Gemini writes the conversation, and the server checks every price against the seller's limit. That limit is never sent to the browser, a customer gets six offers in 24 hours, and the agreed price follows them into the cart and checkout." },
      { title: "Orders that stay correct", text: "Orders use database transactions, and each request carries a key so a double tap cannot create two orders. One cart is split into separate orders for each shop." },
      { title: "Money for sellers", text: "Sellers see their ledger, settlement cycles and payout history. Returns and exchanges are part of the same flow, and reports export to Excel." },
      { title: "Fast lists", text: "Catalog pages are cached and refreshed in the background, and a scheduled job ranks products and shops by rating, orders and stock." },
    ],
    parts: [
      { name: "Customer site and apps", text: "Next.js website, with Android and iOS apps on the same API." },
      { name: "Seller and admin panels", text: "Products, orders, returns, settlements, approvals and roles." },
      { name: "REST API", text: "Express with Firebase login, Joi validation and role-based permissions." },
      { name: "AI services", text: "Gemini for bargaining and product descriptions, and a worker for try-on images." },
      { name: "MongoDB and Cloudinary", text: "Orders, sessions and ledgers in MongoDB, images in Cloudinary." },
    ],
    stack: ["Next.js", "React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Mongoose", "Firebase", "Google Gemini", "Cloudinary", "OneSignal"],
    links: [
      { label: "Open the website", href: "https://myahmedabadshops.com" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.myahmedabad" },
      { label: "App Store", href: "https://apps.apple.com/in/app/my-ahmedabad-app/id6841885261" },
    ],
    desktop: { src: "/images/myahmedabad-desktop.webp", alt: "MyAhmedabad home page with shopping categories", address: "myahmedabadshops.com", height: 1130 },
    phone: { src: "/images/myahmedabad-mobile.webp", alt: "MyAhmedabad home page on a phone", height: 2300 },
    gallery: [{ src: "/images/myahmedabad-clothes.webp", alt: "Clothes section of MyAhmedabad for men, women and kids", address: "myahmedabadshops.com/clothing" }],
    demo: "bargain",
  },
  {
    slug: "seaneb-central",
    stage: "mist",
    name: "SeaNeB Central",
    kind: "Login and payments service",
    status: "In use by SeaNeB products",
    year: "2026",
    role: "Full Stack Developer at Seaneb Technologies",
    line: "One service that handles sign-in, businesses, tax checks, payments and invoices for every SeaNeB product.",
    points: [
      "One phone-number login that works across products.",
      "PAN and GST checks, Cashfree payments and GST invoices in one place.",
      "Moved from Sequelize to Prisma and strict TypeScript while in use.",
    ],
    about: [
      "Each SeaNeB product needs the same things: accounts, businesses, payments and invoices. Instead of building them again for every product, they live in one service.",
      "I started on this service as an intern and still work on it, together with the team.",
    ],
    built: [
      { title: "Single sign-on", text: "A person signs in once on the main SeaNeB site. Each product receives a one-time token and swaps it for its own session on the server. Signing out of one product signs out of all of them." },
      { title: "Payments that are hard to get wrong", text: "The service checks for an earlier payment before it creates a new order, and invoices are made only for orders that were paid, from the amount that was charged." },
      { title: "Business checks", text: "PAN and GST numbers are verified during registration. Identity documents and invoices open only through signed links that expire." },
      { title: "A safer codebase", text: "I moved the queries from Sequelize to Prisma, the code to strict TypeScript and request checks to Zod, then added structured logs and automatic deployment." },
    ],
    parts: [
      { name: "SeaNeB products", text: "Jobs and other product apps." },
      { name: "API gateway", text: "Checks the session and the person's role, then forwards the request." },
      { name: "Central API", text: "Accounts, businesses, branches, locations, verification and payments." },
      { name: "Outside services", text: "Cashfree, MSG91, WhatsApp, email and tax verification." },
      { name: "PostgreSQL", text: "Shared records, with migrations run by Prisma." },
    ],
    stack: ["Node.js", "TypeScript", "Express.js", "PostgreSQL", "Prisma", "Zod", "JWT", "Cashfree", "MSG91", "PDFKit", "GitHub Actions"],
    links: [],
    demo: "signin",
  },
  {
    slug: "finwise",
    stage: "mist",
    name: "FinWise",
    kind: "Personal finance app",
    status: "Personal project, code on GitHub",
    year: "2025",
    role: "Solo project",
    line: "A budgeting app that reads receipts, tracks several accounts and warns you before you overspend.",
    points: [
      "Gemini reads a photo of a receipt and fills in the expense.",
      "Scheduled jobs send budget alerts and record recurring transactions.",
      "Clerk for accounts, Supabase and Prisma for data.",
    ],
    about: ["Typing every expense by hand is the reason most budgets stop after a week. FinWise reads the receipt, fills in the form and lets you check it before saving."],
    built: [
      { title: "Receipt scanning", text: "Take a photo of a bill, and the amount, date and category are filled in for review." },
      { title: "Budgets and accounts", text: "Several accounts in one place, with a monthly budget and a clear view of what is left." },
      { title: "Scheduled work", text: "Inngest runs budget alerts, monthly reports and recurring transactions without a separate server." },
    ],
    parts: [
      { name: "Next.js app", text: "Dashboard, accounts and transactions." },
      { name: "Gemini API", text: "Reads receipts and returns structured fields." },
      { name: "Inngest", text: "Alerts, reports and recurring entries." },
      { name: "Supabase and Prisma", text: "PostgreSQL database and typed queries." },
    ],
    stack: ["Next.js", "Supabase", "Prisma", "Clerk", "Gemini API", "Inngest"],
    links: [{ label: "See the code", href: "https://github.com/Parmarbharatp/finWise" }],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
