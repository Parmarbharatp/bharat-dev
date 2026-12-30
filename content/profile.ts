import type { LogoName } from "./logos";

export const profile = {
  name: "Bharat Parmar",
  role: "Full Stack Developer",
  city: "Ahmedabad, Gujarat, India",
  email: "bharatparmar.work@gmail.com",
  linkedin: "https://www.linkedin.com/in/bharatparmar05",
  github: "https://github.com/Parmarbharatp",
  resume: "/resume/Bharat-Parmar-Resume.pdf",
};

// The facts a recruiter looks for first: either a short value with a note, or a set of logos.
export const facts: { label: string; value?: string; note?: string; logos?: LogoName[] }[] = [
  { label: "Experience", value: "1 year", note: "Seaneb Technologies" },
  { label: "Main stack", logos: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express.js"] },
  { label: "Deployment", logos: ["CI/CD pipelines", "AWS S3", "DigitalOcean", "Nginx"] },
  { label: "Databases", logos: ["PostgreSQL", "MongoDB"] },
  { label: "Education", value: "B.Tech, IT", note: "BVM, class of 2026" },
];

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const jobs = [
  {
    role: "Full Stack Developer",
    company: "Seaneb Technologies",
    place: "Anand, Gujarat",
    from: "Jun 2026",
    to: "Present",
    points: [
      "Rebuilt the SeaNeB Jobs backend as a TypeScript and Express API on PostgreSQL, with 320+ documented endpoints and 460+ automated tests.",
      "Develop the public job website and the employer dashboard in Next.js, from search and applications to candidate management.",
      "Built single sign-on, so one login works across SeaNeB products and signing out ends the session everywhere.",
      "Integrated Cashfree payments and webhooks for job credits and business onboarding, with checks that stop double payments.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Seaneb Technologies",
    place: "Anand, Gujarat",
    from: "Dec 2025",
    to: "May 2026",
    points: [
      "Built REST APIs for the shared SeaNeB service that handles login, businesses, branches and locations for several products.",
      "Added PAN and GST verification, GST invoice PDFs, monthly invoice emails and an API gateway for product backends.",
    ],
  },
  {
    role: "React Developer Intern",
    company: "Elsner Technologies",
    place: "Ahmedabad, Gujarat",
    from: "Apr 2025",
    to: "May 2025",
    points: ["Built responsive React interfaces with reusable components, state management and REST API integration."],
  },
  {
    role: "Web Development Intern",
    company: "HP Param IT Solution",
    place: "Anand, Gujarat",
    from: "Jun 2024",
    to: "Jul 2024",
    points: ["Built React, Node.js and MySQL applications with REST APIs and deployed a sample application to AWS S3."],
  },
];

export const skills = [
  {
    area: "Frontend",
    tools: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Server-side rendering", "Technical SEO"],
    proof: "Public site and employer app for SeaNeB Jobs, storefront and dashboards for MyAhmedabad.",
  },
  {
    area: "Backend",
    tools: ["Node.js", "Express.js", "REST APIs", "OpenAPI", "Webhooks", "Background jobs", "Vitest"],
    proof: "320+ endpoints for SeaNeB Jobs and 130+ for MyAhmedabad.",
  },
  {
    area: "Data",
    tools: ["PostgreSQL", "MongoDB", "MySQL", "Prisma", "Sequelize", "Mongoose"],
    proof: "Moved a shared production service from Sequelize to Prisma.",
  },
  {
    area: "AI",
    tools: ["OpenAI API", "Google Gemini", "Resume parsing", "Image editing models"],
    proof: "Price bargaining in four languages, resume matching, and virtual try-on in development.",
  },
  {
    area: "Deployment",
    tools: ["GitHub Actions CI/CD", "AWS S3", "DigitalOcean", "Nginx", "PM2"],
    proof: "Automated checks on every push, then deployment to development and live servers.",
  },
  {
    area: "Payments and security",
    tools: ["Cashfree", "Razorpay", "Single sign-on", "JWT", "Role-based access", "Rate limiting"],
    proof: "One login across products, and a check for earlier payments before a new order is created.",
  },
];
